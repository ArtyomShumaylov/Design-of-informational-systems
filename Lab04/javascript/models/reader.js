'use strict';

import { ReaderShort } from './reader-short.js';

export class Reader {
    #id;
    #email;
    #address;
    #birthDate;
    #registrationDate;
    #short;

    constructor({ id, surname, name, patronymic, phone, email, address, birthDate, registrationDate }) {
        if (!Reader.validateId(id))             throw new Error('Читатель: Некорректный id');
        if (!Reader.validateSurname(surname))   throw new Error('Читатель: некорректная фамилия');
        if (!Reader.validateName(name))         throw new Error('Читатель: некорректное имя');
        if (!Reader.validatePatronymic(patronymic)) throw new Error('Читатель: некорректное отчество');
        if (!Reader.validatePhone(phone))       throw new Error('Читатель: некорректный телефон');
        if (!Reader.validateEmail(email))       throw new Error('Читатель: некорректный email');
        if (!Reader.validateAddress(address))   throw new Error('Читатель: некорректный адрес');
        if (!Reader.validateBirthDate(birthDate))         throw new Error('Читатель: некорректная дата рождения');
        if (!Reader.validateRegistrationDate(registrationDate)) throw new Error('Читатель: некорректная дата регистрации');

        this.#id = id;
        this.#email = (email ?? '').trim();
        this.#address = address.trim();
        this.#birthDate = birthDate;
        this.#registrationDate = registrationDate;
        this.#short = new ReaderShort({ id, surname, name, patronymic, phone });
    }

    getId()             { return this.#id; }
    getSurname()        { return this.#short.surname; }
    getName()           { return this.#short.name; }
    getPatronymic()     { return this.#short.patronymic; }
    getFio()            { return this.#short.getFio(); }
    getPhone()          { return this.#short.phone; }
    getEmail()          { return this.#email; }
    getAddress()        { return this.#address; }
    getBirthDate()      { return this.#birthDate; }
    getRegistrationDate(){ return this.#registrationDate; }

    static validateId(id) {
        return Number.isInteger(id) && id >= 0;
    }
    static validateSurname(s) {
        return typeof s === 'string' && s.trim().length >= 2 && s.trim().length <= 50;
    }
    static validateName(n) {
        return typeof n === 'string' && n.trim().length >= 2 && n.trim().length <= 50;
    }
    static validatePatronymic(p) {
        if (p === '' || p === null || p === undefined) return true;
        return typeof p === 'string' && p.trim().length >= 2 && p.trim().length <= 50;
    }
    static validatePhone(phone) {
        const digits = String(phone).replace(/\D/g, '');
        return digits.length >= 10 && digits.length <= 15;
    }
    static validateEmail(email) {
        if (email === '' || email === null || email === undefined) return true;
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
    }
    static validateAddress(address) {
        return typeof address === 'string' && address.trim().length >= 3 && address.trim().length <= 200;
    }
    static validateBirthDate(date) {
        if (typeof date !== 'string' || isNaN(Date.parse(date))) return false;
        return new Date(date) <= new Date();
    }
    static validateRegistrationDate(date) {
        return typeof date === 'string' && !isNaN(Date.parse(date));
    }

    getShort() { return this.#short; }

    static fromJSON(json) {
        const obj = typeof json === 'string' ? JSON.parse(json) : json;
        return new Reader({
            id: Number(obj.id),
            surname: String(obj.surname),
            name: String(obj.name),
            patronymic: obj.patronymic ? String(obj.patronymic) : '',
            phone: String(obj.phone),
            email: obj.email ? String(obj.email) : '',
            address: String(obj.address ?? ''),
            birthDate: String(obj.birthDate ?? ''),
            registrationDate: String(obj.registrationDate ?? ''),
        });
    }

    static fromString(str) {
        const [id, surname, name, patronymic, phone, email, address, birthDate, registrationDate] =
            String(str).split('|').map(s => s.trim());
        return new Reader({ 
            id: Number(id), surname, name, patronymic, phone, email, address, birthDate, registrationDate 
        });
    }

    toString() {
        return `[Reader] id=${this.#id}, fio="${this.getFio()}", phone="${this.getPhone()}", ` +
               `email="${this.#email}", address="${this.#address}", ` +
               `birth=${this.#birthDate}, reg=${this.#registrationDate}`;
    }

    brief() {
        return `${this.getFio()} (${this.getPhone()})`;
    }

    equals(other) {
        return other instanceof Reader && this.#id === other.#id;
    }

    toJSON() {
        return {
            id: this.#id,
            surname: this.#short.surname,
            name: this.#short.name,
            patronymic: this.#short.patronymic,
            phone: this.#short.phone,
            email: this.#email,
            address: this.#address,
            birthDate: this.#birthDate,
            registrationDate: this.#registrationDate,
        };
    }
}