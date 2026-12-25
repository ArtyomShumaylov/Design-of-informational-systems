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
            onEdit: (id) => this.#openForm(id),
            onDelete: (id) => this.#delete(id),
            readersMap: this.#buildReadersMap(),
            booksMap: this.#buildBooksMap(),
        });
        this.#repository.subscribe(this.#view);
        this.#view.update(this.#repository.getAll());
        this.#bindAddButton();
    }

    #buildReadersMap() {
        const m = {};
        this.#readersRepo.getAll().forEach(r => m[r.getId()] = r.getShort().fio);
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
        const books = this.#booksRepo.getAll();
        this.#formRoot.innerHTML = this.#formTemplate(entity, readers, books);
        this.#formRoot.querySelector('form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.#submitForm(id);
        });
    }

    #formTemplate(entity, readers, books) {
        const v = entity ?? {
            getReaderId: () => '', getBookId: () => '',
            getLoanDate: () => '', getReturnDate: () => '', getStatus: () => 'active',
        };
        const rOpts = readers.map(r =>
            `<option value="${r.getId()}" ${r.getId() === v.getReaderId() ? 'selected' : ''}>${r.getShort().fio}</option>`
        ).join('');
        const bOpts = books.map(b =>
            `<option value="${b.getId()}" ${b.getId() === v.getBookId() ? 'selected' : ''}>${b.getTitle()}</option>`
        ).join('');
        const statuses = ['active', 'returned', 'overdue'].map(s =>
            `<option value="${s}" ${s === v.getStatus() ? 'selected' : ''}>${s}</option>`
        ).join('');
        return `
            <form class="entity-form">
                <h3>${entity ? 'Редактирование' : 'Новая'} выдача</h3>
                <label>Читатель <select name="readerId" required>${rOpts}</select></label>
                <label>Книга <select name="bookId" required>${bOpts}</select></label>
                <label>Дата выдачи <input name="loanDate" type="date" value="${v.getLoanDate()}" required></label>
                <label>Дата возврата <input name="returnDate" type="date" value="${v.getReturnDate() ?? ''}"></label>
                <label>Статус <select name="status">${statuses}</select></label>
                <button type="submit">Сохранить</button>
                <button type="button" data-action="cancel">Отмена</button>
            </form>
        `;
    }

    #submitForm(id) {
        const form = this.#formRoot.querySelector('form');
        const data = Object.fromEntries(new FormData(form).entries());
        data.readerId = Number(data.readerId);
        data.bookId = Number(data.bookId);
        data.returnDate = data.returnDate || null;
        try {
            if (id) {
                this.#repository.update(new Loan({ id, ...data }));
            } else {
                this.#repository.add(new Loan({ id: 0, ...data }));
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
}