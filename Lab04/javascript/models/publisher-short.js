'use strict';

export class PublisherShort {
    constructor({ id, name, city }) {
        if (!Number.isInteger(id) || id <= 0) throw new Error('PublisherShort: invalid id');
        if (typeof name !== 'string' || name.trim().length === 0)
            throw new Error('PublisherShort: invalid name');
        if (typeof city !== 'string' || city.trim().length === 0)
            throw new Error('PublisherShort: invalid city');

        this.id = id;
        this.name = name.trim();
        this.city = city.trim();
    }

    toString() {
        return `[PublisherShort] id=${this.id}, name="${this.name}", city="${this.city}"`;
    }

    equals(other) {
        return other instanceof PublisherShort && this.id === other.id;
    }

    toJSON() {
        return { id: this.id, name: this.name, city: this.city };
    }
}