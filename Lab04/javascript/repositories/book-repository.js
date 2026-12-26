'use strict';

import { Observable } from './observer.js';
import { Book } from '../models/book.js';

const STORAGE_KEY = 'books';

export class BookRepository {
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
            .map(b => Book.fromJSON(b));
    }

    getById(id) {
        const numId = parseInt(id, 10);
        return this.getAll().find(b => b.getId() === numId) ?? null;
    }

    #nextId() {
        const all = this.getAll();
        return all.length === 0 ? 1 : Math.max(...all.map(b => b.getId())) + 1;
    }

    #validateUniqueness(isbn, excludeId = null) {
        const all = this.getAll();
        const normalizedIsbn = Book.normalizeIsbn(isbn);
        const duplicate = all.find(b =>
            Book.normalizeIsbn(b.getIsbn()) === normalizedIsbn &&
            b.getId() !== excludeId
        );
        if (duplicate) {
            throw new Error(`Книга с ISBN "${isbn}" уже существует`);
        }
    }

    add(data) {
        this.#validateUniqueness(data.isbn);
        const entity = new Book({ ...data, id: this.#nextId() });
        const all = this.getAll();
        all.push(entity);
        localStorage.setItem(this.#storageKey, JSON.stringify(all.map(b => b.toJSON())));
        this.#notify();
        return entity;
    }

    update(entity) {
        if (!(entity instanceof Book)) throw new Error('Expected Book');
        this.#validateUniqueness(entity.getIsbn(), entity.getId());
        const all = this.getAll();
        const idx = all.findIndex(b => b.getId() === entity.getId());
        if (idx === -1) throw new Error('Book not found');
        all[idx] = entity;
        localStorage.setItem(this.#storageKey, JSON.stringify(all.map(b => b.toJSON())));
        this.#notify();
    }

    delete(id) {
        const numId = parseInt(id, 10);
        const all = this.getAll().filter(b => b.getId() !== numId);
        localStorage.setItem(this.#storageKey, JSON.stringify(all.map(b => b.toJSON())));
        this.#notify();
    }

    getCount() { return this.getAll().length; }

    getKNShortList(k, n) {
        const shorts = this.getAll().map(b => b.getShort());
        return shorts.slice(n * k, n * k + k);
    }
}