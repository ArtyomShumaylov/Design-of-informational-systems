'use strict';

export class ReaderShort {
    constructor({ id, surname, name, patronymic, phone }) {
        if (!Number.isInteger(id) || id <= 0) throw new Error('ReaderShort: invalid id');
        if (typeof surname !== 'string' || surname.trim().length < 2) throw new Error('ReaderShort: invalid surname');
        if (typeof name !== 'string' || name.trim().length < 2) throw new Error('ReaderShort: invalid name');
        if (typeof phone !== 'string' || phone.trim().length === 0) throw new Error('ReaderShort: invalid phone');

        this.id = id;
        this.surname = surname.trim();
        this.name = name.trim();
        this.patronymic = (patronymic ?? '').trim();
        this.phone = phone.trim();
    }

    /** Объединённое ФИО для отображения в таблицах */
    getFio() {
        return this.patronymic 
            ? `${this.surname} ${this.name} ${this.patronymic}`
            : `${this.surname} ${this.name}`;
    }

    toString() {
        return `[ReaderShort] id=${this.id}, fio="${this.getFio()}", phone="${this.phone}"`;
    }

    equals(other) {
        return other instanceof ReaderShort && this.id === other.id;
    }

    toJSON() {
        return { 
            id: this.id, 
            surname: this.surname, 
            name: this.name, 
            patronymic: this.patronymic, 
            phone: this.phone 
        };
    }
}