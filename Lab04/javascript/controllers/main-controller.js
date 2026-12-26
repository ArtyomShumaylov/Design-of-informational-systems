'use strict';

import { Reader } from '../models/reader.js';
import { MainView } from '../views/main-view.js';

export class MainController {
    #repository;
    #view;
    #formRoot;

    constructor(repository, viewRoot, formRoot) {
        this.#repository = repository;
        this.#formRoot = formRoot;

        this.#view = new MainView(viewRoot, {
            onEdit:   (id) => this.#openForm(id),
            onDelete: (id) => this.#delete(id),
        });

        this.#repository.subscribe(this.#view);
        this.#view.update(this.#repository.getAll());

        this.#bindAddButton();
    }

    #bindAddButton() {
        const btn = document.querySelector('[data-action="add-reader"]');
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
        const v = entity ?? {
            getSurname: () => '', getName: () => '', getPatronymic: () => '',
            getPhone: () => '', getEmail: () => '',
            getAddress: () => '', getBirthDate: () => '', getRegistrationDate: () => '',
        };
        return `
            <form class="entity-form">
                <h3>${entity ? 'Редактирование' : 'Новый'} читатель</h3>
                <label>Фамилия <input name="surname" value="${v.getSurname()}" required minlength="2"></label>
                <label>Имя <input name="name" value="${v.getName()}" required minlength="2"></label>
                <label>Отчество <input name="patronymic" value="${v.getPatronymic()}"></label>
                <label>Телефон <input name="phone" value="${v.getPhone()}" required></label>
                <label>Email <input name="email" type="email" value="${v.getEmail()}"></label>
                <label>Адрес <input name="address" value="${v.getAddress()}" required></label>
                <label>Дата рождения <input name="birthDate" type="date" value="${v.getBirthDate()}" required></label>
                <label>Дата регистрации <input name="registrationDate" type="date" value="${v.getRegistrationDate()}" required></label>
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
                this.#repository.update(new Reader({ id, ...data }));
            } else {
                this.#repository.add(data);
            }
            this.#formRoot.innerHTML = '';
        } catch (err) {
            alert('Ошибка валидации: ' + err.message);
        }
    }

    #delete(id) {
        if (confirm('Удалить читателя?')) this.#repository.delete(id);
    }
}