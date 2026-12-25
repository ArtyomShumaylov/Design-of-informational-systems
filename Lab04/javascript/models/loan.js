'use strict';

import { LoanShort } from './loan-short.js';

const STATUSES = ['active', 'returned', 'overdue'];

export class Loan {
    #id; #readerId; #bookId; #loanDate; #returnDate; #status;

    constructor({ id, readerId, bookId, loanDate, returnDate, status }) {
        if (!Loan.validateId(id)) throw new Error('Loan: invalid id');
        if (!Loan.validateId(readerId)) throw new Error('Loan: invalid readerId');
        if (!Loan.validateId(bookId)) throw new Error('Loan: invalid bookId');
        if (!Loan.validateDate(loanDate)) throw new Error('Loan: invalid loanDate');
        if (returnDate !== null && !Loan.validateDate(returnDate))
            throw new Error('Loan: invalid returnDate');
        if (!Loan.validateStatus(status)) throw new Error('Loan: invalid status');
        if (returnDate !== null && new Date(returnDate) < new Date(loanDate))
            throw new Error('Loan: returnDate < loanDate');

        this.#id = id;
        this.#readerId = readerId;
        this.#bookId = bookId;
        this.#loanDate = loanDate;
        this.#returnDate = returnDate;
        this.#status = status;
    }

    getId()         { return this.#id; }
    getReaderId()   { return this.#readerId; }
    getBookId()     { return this.#bookId; }
    getLoanDate()   { return this.#loanDate; }
    getReturnDate() { return this.#returnDate; }
    getStatus()     { return this.#status; }

    static validateId(id)       { return Number.isInteger(id) && id > 0; }
    static validateDate(d)      { return typeof d === 'string' && !isNaN(Date.parse(d)); }
    static validateStatus(s)    { return STATUSES.includes(s); }

    getShort(readerFio = '—', bookTitle = '—') {
        return new LoanShort({
            id: this.#id, readerFio, bookTitle, status: this.#status,
        });
    }

    static fromJSON(json) {
        const o = typeof json === 'string' ? JSON.parse(json) : json;
        return new Loan({
            id: Number(o.id),
            readerId: Number(o.readerId),
            bookId: Number(o.bookId),
            loanDate: String(o.loanDate),
            returnDate: o.returnDate ? String(o.returnDate) : null,
            status: String(o.status),
        });
    }

    static fromString(str) {
        const [id, readerId, bookId, loanDate, returnDate, status] = str.split('|').map(s => s.trim());
        return new Loan({
            id: Number(id), readerId: Number(readerId), bookId: Number(bookId),
            loanDate, returnDate: returnDate === 'null' ? null : returnDate, status,
        });
    }

    toString() {
        return `[Loan] id=${this.#id}, readerId=${this.#readerId}, bookId=${this.#bookId}, ` +
               `loan=${this.#loanDate}, return=${this.#returnDate}, status=${this.#status}`;
    }

    brief() {
        return `Выдача #${this.#id} (${this.#status})`;
    }

    equals(other) {
        return other instanceof Loan && this.#id === other.#id;
    }

    toJSON() {
        return {
            id: this.#id, readerId: this.#readerId, bookId: this.#bookId,
            loanDate: this.#loanDate, returnDate: this.#returnDate, status: this.#status,
        };
    }
}