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

    subscribe(sub)    { this.#observable.subscribe(sub); }
    unsubscribe(sub)  { this.#observable.unsubscribe(sub); }
    #notify()         { this.#observable.notify(this.getAll()); }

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

    #validateUniqueness(name, excludeId = null) {
        const all = this.getAll();
        const duplicate = all.find(p =>
            p.getName().toLowerCase() === name.toLowerCase() &&
            p.getId() !== excludeId
        );
        if (duplicate) {
            throw new Error(`Издательство с названием "${name}" уже существует`);
        }
    }

    add(data) {
        this.#validateUniqueness(data.name);
        const entity = new Publisher({ ...data, id: this.#nextId() });
        const all = this.getAll();
        all.push(entity);
        localStorage.setItem(this.#storageKey, JSON.stringify(all.map(p => p.toJSON())));
        this.#notify();
        return entity;
    }

    update(entity) {
        if (!(entity instanceof Publisher)) throw new Error('Expected Publisher');
        this.#validateUniqueness(entity.getName(), entity.getId());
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
        const shorts = this.getAll().map(p => p.getShort());
        return shorts.slice(n * k, n * k + k);
    }
}