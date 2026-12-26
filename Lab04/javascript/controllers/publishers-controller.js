'use strict';

import { Publisher } from '../models/publisher.js';
import { PublishersView } from '../views/publishers-view.js';

export class PublishersController {
    #repository;
    #view;
    #formRoot;

    constructor(repository, viewRoot, formRoot) {
        this.#repository = repository;
        this.#formRoot = formRoot;

        this.#view = new PublishersView(viewRoot, {
            onEdit:   (id) => this.#openForm(id),
            onDelete: (id) => this.#delete(id),
        });

        this.#repository.subscribe(this.#view);
        this.#view.update(this.#repository.getAll());

        this.#bindAddButton();
    }

    #bindAddButton() {
        const btn = document.querySelector('[data-action="add-publisher"]');
        if (btn) btn.addEventListener('click', () => this.#openForm(null));
    }

    #openForm(id) {
        const entity = id ? this.#repository.getById(id) : null;
        this.#formRoot.innerHTML = this.#formTemplate(entity);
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

    #formTemplate(entity) {
        const v = entity ?? { getName: () => '', getCity: () => '', getAddress: () => '' };
        return `
            <form class="entity-form">
                <h3>${entity ? 'Редактирование' : 'Новое'} издательство</h3>
                <label>Название <input name="name" value="${v.getName()}" required minlength="2"></label>
                <label>Город <input name="city" value="${v.getCity()}" required minlength="2"></label>
                <label>Адрес <input name="address" value="${v.getAddress()}" required minlength="3"></label>
                <button type="submit">Сохранить</button>
                <button type="button" data-action="cancel">Отмена</button>
            </form>
        `;
    }

    #submitForm(id) {
        const form = this.#formRoot.querySelector('form');
        const data = Object.fromEntries(new FormData(form).entries());
        try {
            if (id) {
                this.#repository.update(new Publisher({ id, ...data }));
            } else {
                this.#repository.add(data);
            }
            this.#formRoot.innerHTML = '';
        } catch (err) {
            alert('Ошибка валидации: ' + err.message);
        }
    }

    #delete(id) {
        if (confirm('Удалить издательство?')) this.#repository.delete(id);
    }
}