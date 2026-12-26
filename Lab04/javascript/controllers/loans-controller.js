'use strict';

import { Loan } from '../models/loan.js';
import { LoansView } from '../views/loans-view.js';

export class LoansController {
    #repository;
    #readersRepo;
    #booksRepo;
    #view;
    #formRoot;

    constructor(repository, readersRepo, booksRepo, viewRoot, formRoot) {
        this.#repository = repository;
        this.#readersRepo = readersRepo;
        this.#booksRepo = booksRepo;
        this.#formRoot = formRoot;

        this.#view = new LoansView(viewRoot, {
            onEdit:   (id) => this.#openForm(id),
            onDelete: (id) => this.#delete(id),
            readersMap: this.#buildReadersMap(),
            booksMap:   this.#buildBooksMap(),
        });

        this.#repository.subscribe(this.#view);
        this.#view.update(this.#repository.getAll());

        this.#bindAddButton();
    }

    #buildReadersMap() {
        const m = {};
        this.#readersRepo.getAll().forEach(r => m[r.getId()] = r.getFio());
        return m;
    }

    #buildBooksMap() {
        const m = {};
        this.#booksRepo.getAll().forEach(b => m[b.getId()] = b.getTitle());
        return m;
    }

    #bindAddButton() {
        const btn = document.querySelector('[data-action="add-loan"]');
        if (btn) btn.addEventListener('click', () => this.#openForm(null));
    }

    #openForm(id) {
        const entity = id ? this.#repository.getById(id) : null;
        const readers = this.#readersRepo.getAll();
        const books   = this.#booksRepo.getAll();
        if (readers.length === 0 || books.length === 0) {
            alert('Сначала создайте хотя бы одного читателя и одну книгу.');
            return;
        }
        this.#formRoot.innerHTML = this.#formTemplate(entity, readers, books);
        const form = this.#formRoot.querySelector('form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.#submitForm(id);
        });
        const cancelBtn = this.#formRoot.querySelector('[data-action="cancel"]');
        if (cancelBtn) {
            cancelBtn.addEventListener('click', () => { this.#formRoot.innerHTML = ''; });
        }
    }

    #formTemplate(entity, readers, books) {
        const v = entity ?? {
            getReaderId:   () => '',
            getBookId:     () => '',
            getLoanDate:   () => this.#todayISO(),
            getReturnDate: () => '',
            getStatus:     () => 'active',
        };
        const rOpts = readers.map(r => {
            const selected = r.getId() === v.getReaderId() ? 'selected' : '';
            return `<option value="${r.getId()}" ${selected}>${r.getFio()}</option>`;
        }).join('');
        const bOpts = books.map(b => {
            const selected = b.getId() === v.getBookId() ? 'selected' : '';
            return `<option value="${b.getId()}" ${selected}>${b.getTitle()} (${b.getYear()})</option>`;
        }).join('');
        const statuses = ['active', 'returned', 'overdue'];
        const statusOptions = statuses.map(s =>
            `<option value="${s}" ${s === v.getStatus() ? 'selected' : ''}>${s}</option>`
        ).join('');
        return `
            <form class="entity-form">
                <h3>${entity ? 'Редактирование' : 'Новая'} выдача</h3>
                <label>Читатель <select name="readerId" required>${rOpts}</select></label>
                <label>Книга <select name="bookId" required>${bOpts}</select></label>
                <label>Дата выдачи <input name="loanDate" type="date" value="${v.getLoanDate()}" required></label>
                <label>Дата возврата <input name="returnDate" type="date" value="${v.getReturnDate() ?? ''}"></label>
                <label>Статус <select name="status">${statusOptions}</select></label>
                <button type="submit">Сохранить</button>
                <button type="button" data-action="cancel">Отмена</button>
            </form>
        `;
    }

    #submitForm(id) {
        const form = this.#formRoot.querySelector('form');
        const raw = Object.fromEntries(new FormData(form).entries());
        const data = {
            readerId:   Number(raw.readerId),
            bookId:     Number(raw.bookId),
            loanDate:   raw.loanDate,
            returnDate: raw.returnDate ? raw.returnDate : null,
            status:     raw.status,
        };
        try {
            if (id) {
                this.#repository.update(new Loan({ id, ...data }));
            } else {
                this.#repository.add(data);
            }
            this.#formRoot.innerHTML = '';
            this.#view.setMaps(this.#buildReadersMap(), this.#buildBooksMap());
            this.#view.update(this.#repository.getAll());
        } catch (err) {
            alert('Ошибка валидации: ' + err.message);
        }
    }

    #delete(id) {
        if (confirm('Удалить выдачу?')) this.#repository.delete(id);
    }

    #todayISO() {
        const d = new Date();
        const yyyy = d.getFullYear();
        const mm   = String(d.getMonth() + 1).padStart(2, '0');
        const dd   = String(d.getDate()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}`;
    }
}