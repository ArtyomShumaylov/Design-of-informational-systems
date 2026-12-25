'use strict';

export class FilteringSortingDecorator {
    #wrapped;
    #filterStrategy = null;
    #sortStrategy = null;

    constructor(wrappedRepository) {
        this.#wrapped = wrappedRepository;
    }

    // ---------- делегирование Observer ----------
    subscribe(sub)    { this.#wrapped.subscribe(sub); }
    unsubscribe(sub)  { this.#wrapped.unsubscribe(sub); }

    // ---------- стратегии ----------
    setFilter(strategy)  { this.#filterStrategy = strategy; }
    setSort(strategy)    { this.#sortStrategy = strategy; }
    clearFilter()        { this.#filterStrategy = null; }
    clearSort()          { this.#sortStrategy = null; }

    // ---------- применение стратегий ----------
    #applyPipeline(list) {
        let result = [...list];
        if (this.#filterStrategy) result = this.#filterStrategy.apply(result);
        if (this.#sortStrategy)   result = this.#sortStrategy.apply(result);
        return result;
    }

    // ---------- CRUD (прямая делегация) ----------
    add(e)         { return this.#wrapped.add(e); }
    update(e)      { return this.#wrapped.update(e); }
    delete(id)     { return this.#wrapped.delete(id); }
    getById(id)    { return this.#wrapped.getById(id); }
    getCount()     { return this.#applyPipeline(this.#wrapped.getAll()).length; }

    // ---------- переопределённые методы ----------
    getAll() {
        return this.#applyPipeline(this.#wrapped.getAll());
    }

    getKNShortList(k, n) {
        const all = this.#applyPipeline(this.#wrapped.getAll());
        return all.slice(n * k, n * k + k).map(e => e.getShort ? e.getShort() : e);
    }
}