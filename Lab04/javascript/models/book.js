'use strict';

import { BookShort } from './book-short.js';

export class Book {
    #id; #title; #isbn; #year; #publisherId; #pages;

    constructor({ id, title, isbn, year, publisherId, pages }) {
        if (!Book.validateId(id)) throw new Error('Book: invalid id');
        if (!Book.validateTitle(title)) throw new Error('Book: invalid title');
        if (!Book.validateIsbn(isbn)) throw new Error('Book: invalid isbn');
        if (!Book.validateYear(year)) throw new Error('Book: invalid year');
        if (!Book.validatePublisherId(publisherId)) throw new Error('Book: invalid publisherId');
        if (!Book.validatePages(pages)) throw new Error('Book: invalid pages');

        this.#id = id;
        this.#title = title.trim();
        this.#isbn = Book.normalizeIsbn(isbn);
        this.#year = year;
        this.#publisherId = publisherId;
        this.#pages = pages;
    }

    getId()         { return this.#id; }
    getTitle()      { return this.#title; }
    getIsbn()       { return this.#isbn; }
    getYear()       { return this.#year; }
    getPublisherId(){ return this.#publisherId; }
    getPages()      { return this.#pages; }

    // ---------- валидаторы ----------
    static validateId(id)         { return Number.isInteger(id) && id > 0; }
    static validateTitle(t)       { return typeof t === 'string' && t.trim().length >= 1 && t.trim().length <= 200; }
    static validateIsbn(isbn)     { return /^\d{10}(\d{3})?$/.test(Book.normalizeIsbn(isbn)); }
    static validateYear(y)        { return Number.isInteger(y) && y >= 1450 && y <= new Date().getFullYear(); }
    static validatePublisherId(p) { return Number.isInteger(p) && p > 0; }
    static validatePages(p)       { return Number.isInteger(p) && p >= 1 && p <= 20000; }

    static normalizeIsbn(isbn) { return String(isbn).replace(/[-\s]/g, ''); }

    // ---------- краткая версия ----------
    getShort(publisherName = '—') {
        return new BookShort({ id: this.#id, title: this.#title, publisherName });
    }

    // ---------- фабрики ----------
    static fromJSON(json) {
        const obj = typeof json === 'string' ? JSON.parse(json) : json;
        return new Book({
            id: Number(obj.id),
            title: String(obj.title),
            isbn: String(obj.isbn),
            year: Number(obj.year),
            publisherId: Number(obj.publisherId),
            pages: Number(obj.pages),
        });
    }

    static fromString(str) {
        const [id, title, isbn, year, publisherId, pages] = str.split('|').map(s => s.trim());
        return new Book({
            id: Number(id), title, isbn,
            year: Number(year), publisherId: Number(publisherId), pages: Number(pages),
        });
    }

    toString() {
        return `[Book] id=${this.#id}, "${this.#title}", ISBN=${this.#isbn}, year=${this.#year}, pages=${this.#pages}`;
    }

    brief() {
        return `${this.#title} (${this.#year})`;
    }

    equals(other) {
        return other instanceof Book && this.#id === other.#id;
    }

    toJSON() {
        return {
            id: this.#id, title: this.#title, isbn: this.#isbn,
            year: this.#year, publisherId: this.#publisherId, pages: this.#pages,
        };
    }
}