'use strict';

export class LoanShort {
    constructor({ id, readerFio, bookTitle, status }) {
        if (!Number.isInteger(id) || id <= 0) throw new Error('LoanShort: invalid id');
        this.id = id;
        this.readerFio = (readerFio ?? '—').trim();
        this.bookTitle = (bookTitle ?? '—').trim();
        this.status = (status ?? 'active').trim();
    }

    toString() {
        return `[LoanShort] id=${this.id}, reader="${this.readerFio}", book="${this.bookTitle}", status=${this.status}`;
    }

    equals(other) {
        return other instanceof LoanShort && this.id === other.id;
    }

    toJSON() {
        return { id: this.id, readerFio: this.readerFio, bookTitle: this.bookTitle, status: this.status };
    }
}