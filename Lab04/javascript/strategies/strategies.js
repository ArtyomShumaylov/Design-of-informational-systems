'use strict';

export class FieldFilterStrategy {
    #field;
    #value;

    constructor(field, value) {
        if (typeof field !== 'string' || field.trim().length === 0) {
            throw new Error('FieldFilterStrategy: invalid field');
        }
        this.#field = field.trim();
        this.#value = String(value ?? '').toLowerCase();
    }

    apply(list) {
        if (!Array.isArray(list)) throw new Error('FieldFilterStrategy: list must be an array');
        if (this.#value === '') return [...list];
        return list.filter(obj => {
            const fieldValue = obj[this.#field];
            if (fieldValue === null || fieldValue === undefined) return false;
            return String(fieldValue).toLowerCase().includes(this.#value);
        });
    }
}

export class FieldSortStrategy {
    #field;
    #direction;

    constructor(field, direction = 'asc') {
        if (typeof field !== 'string' || field.trim().length === 0) {
            throw new Error('FieldSortStrategy: invalid field');
        }
        if (direction !== 'asc' && direction !== 'desc') {
            throw new Error('FieldSortStrategy: direction must be "asc" or "desc"');
        }
        this.#field = field.trim();
        this.#direction = direction;
    }

    apply(list) {
        if (!Array.isArray(list)) throw new Error('FieldSortStrategy: list must be an array');
        const sorted = [...list];
        sorted.sort((a, b) => {
            const valA = a[this.#field];
            const valB = b[this.#field];
            if (valA === null || valA === undefined) return 1;
            if (valB === null || valB === undefined) return -1;
            if (typeof valA === 'number' && typeof valB === 'number') {
                return this.#direction === 'asc' ? valA - valB : valB - valA;
            }
            const strA = String(valA).toLowerCase();
            const strB = String(valB).toLowerCase();
            if (strA < strB) return this.#direction === 'asc' ? -1 : 1;
            if (strA > strB) return this.#direction === 'asc' ? 1 : -1;
            return 0;
        });
        return sorted;
    }
}