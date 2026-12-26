'use strict';

import { Observable } from './observer.js';
import { Loan } from '../models/loan.js';

const STORAGE_KEY = 'loans';

export class LoanRepository {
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
            .map(l => Loan.fromJSON(l));
    }

    getById(id) {
        const numId = parseInt(id, 10);
        return this.getAll().find(l => l.getId() === numId) ?? null;
    }

    #nextId() {
        const all = this.getAll();
        return all.length === 0 ? 1 : Math.max(...all.map(l => l.getId())) + 1;
    }

    #validateUniqueness(readerId, bookId, status, excludeId = null) {
        const all = this.getAll();
        if (status === 'active') {
            const duplicate = all.find(l =>
                l.getReaderId() === readerId &&
                l.getBookId() === bookId &&
                l.getStatus() === 'active' &&
                l.getId() !== excludeId
            );
            if (duplicate) {
                throw new Error(`Эта книга уже выдана этому читателю и не возвращена`);
            }
        }
    }

    add(data) {
        this.#validateUniqueness(data.readerId, data.bookId, data.status);
        const entity = new Loan({ ...data, id: this.#nextId() });
        const all = this.getAll();
        all.push(entity);
        localStorage.setItem(this.#storageKey, JSON.stringify(all.map(l => l.toJSON())));
        this.#notify();
        return entity;
    }

    update(entity) {
        if (!(entity instanceof Loan)) throw new Error('Expected Loan');
        this.#validateUniqueness(entity.getReaderId(), entity.getBookId(), entity.getStatus(), entity.getId());
        const all = this.getAll();
        const idx = all.findIndex(l => l.getId() === entity.getId());
        if (idx === -1) throw new Error('Loan not found');
        all[idx] = entity;
        localStorage.setItem(this.#storageKey, JSON.stringify(all.map(l => l.toJSON())));
        this.#notify();
    }

    delete(id) {
        const numId = parseInt(id, 10);
        const all = this.getAll().filter(l => l.getId() !== numId);
        localStorage.setItem(this.#storageKey, JSON.stringify(all.map(l => l.toJSON())));
        this.#notify();
    }

    getCount() { return this.getAll().length; }

    getKNShortList(k, n) {
        const shorts = this.getAll().map(l => l.getShort());
        return shorts.slice(n * k, n * k + k);
    }
}