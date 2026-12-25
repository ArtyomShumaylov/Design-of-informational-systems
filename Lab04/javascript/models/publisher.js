'use strict';

import { PublisherShort } from './publisher-short.js';

export class Publisher {
    #id; #name; #city; #address;

    constructor({ id, name, city, address }) {
        if (!Publisher.validateId(id)) throw new Error('Publisher: invalid id');
        if (!Publisher.validateName(name)) throw new Error('Publisher: invalid name');
        if (!Publisher.validateCity(city)) throw new Error('Publisher: invalid city');
        if (!Publisher.validateAddress(address)) throw new Error('Publisher: invalid address');

        this.#id = id;
        this.#name = name.trim();
        this.#city = city.trim();
        this.#address = address.trim();
    }

    // ---------- getters (инкапсуляция) ----------
    getId()      { return this.#id; }
    getName()    { return this.#name; }
    getCity()    { return this.#city; }
    getAddress() { return this.#address; }

    // ---------- статические валидаторы ----------
    static validateId(id)      { return Number.isInteger(id) && id > 0; }
    static validateName(name)  { return typeof name === 'string' && name.trim().length >= 2 && name.trim().length <= 100; }
    static validateCity(city)  { return typeof city === 'string' && city.trim().length >= 2 && city.trim().length <= 60; }
    static validateAddress(a)  { return typeof a === 'string' && a.trim().length >= 3 && a.trim().length <= 200; }

    // ---------- краткая версия (делегирование) ----------
    getShort() {
        return new PublisherShort({ id: this.#id, name: this.#name, city: this.#city });
    }

    // ---------- конструкторы-фабрики ----------
    static fromJSON(json) {
        const obj = typeof json === 'string' ? JSON.parse(json) : json;
        return new Publisher({
            id: Number(obj.id),
            name: String(obj.name),
            city: String(obj.city),
            address: String(obj.address ?? ''),
        });
    }

    static fromString(str) {
        // формат: "id|name|city|address"
        const [id, name, city, address] = str.split('|').map(s => s.trim());
        return new Publisher({ id: Number(id), name, city, address });
    }

    // ---------- вывод / сравнение ----------
    toString() {
        return `[Publisher] id=${this.#id}, name="${this.#name}", city="${this.#city}", address="${this.#address}"`;
    }

    brief() {
        return `${this.#name} (${this.#city})`;
    }

    equals(other) {
        return other instanceof Publisher && this.#id === other.#id;
    }

    toJSON() {
        return { id: this.#id, name: this.#name, city: this.#city, address: this.#address };
    }
}