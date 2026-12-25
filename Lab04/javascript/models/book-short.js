'use strict';

export class BookShort {
    constructor({ id, title, publisherName }) {
        if (!Number.isInteger(id) || id <= 0) throw new Error('BookShort: invalid id');
        if (typeof title !== 'string' || title.trim().length === 0)
            throw new Error('BookShort: invalid title');

        this.id = id;
        this.title = title.trim();
        this.publisherName = (publisherName ?? '—').trim();
    }

    toString() {
        return `[BookShort] id=${this.id}, title="${this.title}", publisher="${this.publisherName}"`;
    }

    equals(other) {
        return other instanceof BookShort && this.id === other.id;
    }

    toJSON() {
        return { id: this.id, title: this.title, publisherName: this.publisherName };
    }
}