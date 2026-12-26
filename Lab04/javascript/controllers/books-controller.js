'use strict';

import { Book } from '../models/book.js';
import { BooksView } from '../views/books-view.js';

export class BooksController {
    #repository;
    #publishersRepo;
    #view;
    #formRoot;

    constructor(repository, publishersRepo, viewRoot, formRoot) {
        this.#repository = repository;
        this.#publishersRepo = publishersRepo;
        this.#formRoot = formRoot;

        this.#view = new BooksView(viewRoot, {
            onEdit:   (id) => this.#openForm(id),
            onDelete: (id) => this.#delete(id),
            publishersMap: this.#buildPublishersMap(),
        });

        this.#repository.subscribe(this.#view);
        this.#view.update(this.#repository.getAll());

        this.#bindAddButton();
    }

    #buildPublishersMap() {
        const map = {};
        this.#publishersRepo.getAll().forEach(p => map[p.getId()] = p.getName());
        return map;
    }

    #bindAddButton() {
        const btn = document.querySelector('[data-action="add-book"]');
        if (btn) btn.addEventListener('click', () => this.#openForm(null));
    }

    #openForm(id) {
        const entity = id ? this.#repository.getById(id) : null;
        const publishers = this.#publishersRepo.getAll();
        if (publishers.length === 0) {
            alert('Сначала создайте хотя бы одно издательство.');
            return;
        }
        this.#formRoot.innerHTML = this.#formTemplate(entity, publishers);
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

    #formTemplate(entity, publishers) {
        const v = entity ?? {
            getTitle: () => '', getIsbn: () => '', getYear: () => '',
            getPublisherId: () => '', getPages: () => '',
        };
        const opts = publishers.map(p =>
            `<option value="${p.getId()}" ${p.getId() === v.getPublisherId() ? 'selected' : ''}>${p.getName()}</option>`
        ).join('');
        return `
            <form class="entity-form">
                <h3>${entity ? 'Редактирование' : 'Новая'} книга</h3>
                <label>Название <input name="title" value="${v.getTitle()}" required></label>
                <label>ISBN <input name="isbn" value="${v.getIsbn()}" required pattern="\\d{10}(\\d{3})?"></label>
                <label>Год <input name="year" type="number" value="${v.getYear()}" required min="1450" max="${new Date().getFullYear()}"></label>
                <label>Издательство
                    <select name="publisherId" required>${opts}</select>
                </label>
                <label>Страниц <input name="pages" type="number" value="${v.getPages()}" required min="1"></label>
                <button type="submit">Сохранить</button>
                <button type="button" data-action="cancel">Отмена</button>
            </form>
        `;
    }

    #submitForm(id) {
        const form = this.#formRoot.querySelector('form');
        const data = Object.fromEntries(new FormData(form).entries());
        data.year = Number(data.year);
        data.pages = Number(data.pages);
        data.publisherId = Number(data.publisherId);
        try {
            if (id) {
                this.#repository.update(new Book({ id, ...data }));
            } else {
                this.#repository.add(data);
            }
            this.#formRoot.innerHTML = '';
            this.#view.setPublishersMap(this.#buildPublishersMap());
            this.#view.update(this.#repository.getAll());
        } catch (err) {
            alert('Ошибка валидации: ' + err.message);
        }
    }

    #delete(id) {
        if (confirm('Удалить книгу?')) this.#repository.delete(id);
    }
}