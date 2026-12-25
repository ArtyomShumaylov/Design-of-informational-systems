'use strict';

import { Observable } from './observer.js';
import { Publisher } from '../models/publisher.js';

const STORAGE_KEY = 'publishers';

export class PublisherRepository {
    #storageKey = STORAGE_KEY;
    #observable = new Observable();

    constructor() {
        if (!localStorage.getItem(this.#storageKey)) {
            localStorage.setItem(this.#storageKey, JSON.stringify([]));
        }
    }

    // ---------- Observer (делегирование) ----------
    subscribe(sub)    { this.#observable.subscribe(sub); }
    unsubscribe(sub)  { this.#observable.unsubscribe(sub); }
    #notify()         { this.#observable.notify(this.getAll()); }

    // ---------- CRUD ----------
    getAll() {
        return JSON.parse(localStorage.getItem(this.#storageKey))
            .map(p => Publisher.fromJSON(p));
    }

    getById(id) {
        const numId = parseInt(id, 10);
        return this.getAll().find(p => p.getId() === numId) ?? null;
    }

    #nextId() {
        const all = this.getAll();
        return all.length === 0 ? 1 : Math.max(...all.map(p => p.getId())) + 1;
    }

    add(entity) {
        if (!(entity instanceof Publisher)) throw new Error('Expected Publisher');
        const all = this.getAll();
        const withNewId = new Publisher({ ...entity.toJSON(), id: this.#nextId() });
        all.push(withNewId);
        localStorage.setItem(this.#storageKey, JSON.stringify(all.map(p => p.toJSON())));
        this.#notify();
        return withNewId;
    }

    update(entity) {
        if (!(entity instanceof Publisher)) throw new Error('Expected Publisher');
        const all = this.getAll();
        const idx = all.findIndex(p => p.getId() === entity.getId());
        if (idx === -1) throw new Error('Publisher not found');
        all[idx] = entity;
        localStorage.setItem(this.#storageKey, JSON.stringify(all.map(p => p.toJSON())));
        this.#notify();
    }

    delete(id) {
        const numId = parseInt(id, 10);
        const all = this.getAll().filter(p => p.getId() !== numId);
        localStorage.setItem(this.#storageKey, JSON.stringify(all.map(p => p.toJSON())));
        this.#notify();
    }

    getCount() { return this.getAll().length; }

    getKNShortList(k, n) {
        // k — размер страницы, n — номер страницы (с 0)
        const shorts = this.getAll().map(p => p.getShort());
        return shorts.slice(n * k, n * k + k);
    }
}