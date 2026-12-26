'use strict';

import { Observable } from './observer.js';
import { Reader } from '../models/reader.js';

const STORAGE_KEY = 'readers';

export class ReaderRepository {
    #storageKey = STORAGE_KEY;
    #observable = new Observable();

    constructor() {
        if (!localStorage.getItem(this.#storageKey)) {
            localStorage.setItem(this.#storageKey, JSON.stringify([]));
        }
    }

    subscribe(sub)    { this.#observable.subscribe(sub); }
    unsubscribe(sub)  { this.#observable.unsubscribe(sub); }
    #notify()         { this.#observable.notify(this.getAll()); }

    getAll() {
        return JSON.parse(localStorage.getItem(this.#storageKey))
            .map(r => Reader.fromJSON(r));
    }

    getById(id) {
        const numId = parseInt(id, 10);
        return this.getAll().find(r => r.getId() === numId) ?? null;
    }

    #nextId() {
        const all = this.getAll();
        return all.length === 0 ? 1 : Math.max(...all.map(r => r.getId())) + 1;
    }

    /**
     * Проверяет уникальность email и телефона.
     * ФИО не проверяем на уникальность - полные тёзки возможны.
     */
    #validateUniqueness(email, phone, excludeId = null) {
        const all = this.getAll();

        if (email && email.trim().length > 0) {
            const duplicateEmail = all.find(r =>
                r.getEmail().toLowerCase() === email.toLowerCase() &&
                r.getId() !== excludeId
            );
            if (duplicateEmail) {
                throw new Error(`Читатель с email "${email}" уже существует`);
            }
        }

        if (phone && phone.trim().length > 0) {
            const digits = String(phone).replace(/\D/g, '');
            const duplicatePhone = all.find(r => {
                const rDigits = r.getPhone().replace(/\D/g, '');
                return rDigits === digits && r.getId() !== excludeId;
            });
            if (duplicatePhone) {
                throw new Error(`Читатель с телефоном "${phone}" уже существует`);
            }
        }
    }

    add(data) {
        this.#validateUniqueness(data.email, data.phone);
        const entity = new Reader({ ...data, id: this.#nextId() });
        const all = this.getAll();
        all.push(entity);
        localStorage.setItem(this.#storageKey, JSON.stringify(all.map(r => r.toJSON())));
        this.#notify();
        return entity;
    }

    update(entity) {
        if (!(entity instanceof Reader)) throw new Error('Expected Reader');
        this.#validateUniqueness(entity.getEmail(), entity.getPhone(), entity.getId());
        const all = this.getAll();
        const idx = all.findIndex(r => r.getId() === entity.getId());
        if (idx === -1) throw new Error('Reader not found');
        all[idx] = entity;
        localStorage.setItem(this.#storageKey, JSON.stringify(all.map(r => r.toJSON())));
        this.#notify();
    }

    delete(id) {
        const numId = parseInt(id, 10);
        const all = this.getAll().filter(r => r.getId() !== numId);
        localStorage.setItem(this.#storageKey, JSON.stringify(all.map(r => r.toJSON())));
        this.#notify();
    }

    getCount() { return this.getAll().length; }

    getKNShortList(k, n) {
        const shorts = this.getAll().map(r => r.getShort());
        return shorts.slice(n * k, n * k + k);
    }
}