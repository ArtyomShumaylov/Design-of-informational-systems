'use strict';

export class FilteringSortingDecorator {
    #wrapped;
    #filterStrategy = null;
    #sortStrategy = null;

    constructor(wrappedRepository) {
        if (!wrappedRepository || typeof wrappedRepository.getAll !== 'function') {
            throw new Error('FilteringSortingDecorator: wrapped repository must have getAll()');
        }
        this.#wrapped = wrappedRepository;
    }

    // Делегирование Observer
    subscribe(subscriber)   { return this.#wrapped.subscribe(subscriber); }
    unsubscribe(subscriber) { return this.#wrapped.unsubscribe(subscriber); }

    setFilter(field, value) {
        import('../strategies/strategies.js').then(({ FieldFilterStrategy }) => {
            this.#filterStrategy = new FieldFilterStrategy(field, value);
        });
    }

    setSort(field, direction = 'asc') {
        import('../strategies/strategies.js').then(({ FieldSortStrategy }) => {
            this.#sortStrategy = new FieldSortStrategy(field, direction);
        });
    }

    clearFilter() { this.#filterStrategy = null; }
    clearSort()   { this.#sortStrategy = null; }

    #applyPipeline(list) {
        let result = [...list];
        if (this.#filterStrategy) result = this.#filterStrategy.apply(result);
        if (this.#sortStrategy)   result = this.#sortStrategy.apply(result);
        return result;
    }

    add(entity)      { return this.#wrapped.add(entity); }
    update(entity)   { return this.#wrapped.update(entity); }
    delete(id)       { return this.#wrapped.delete(id); }
    getById(id)      { return this.#wrapped.getById(id); }

    getAll() {
        return this.#applyPipeline(this.#wrapped.getAll());
    }

    getCount() {
        return this.#applyPipeline(this.#wrapped.getAll()).length;
    }

    getKNShortList(k, n) {
        const all = this.#applyPipeline(this.#wrapped.getAll());
        return all.slice(n * k, n * k + k).map(e => (e.getShort ? e.getShort() : e));
    }
}