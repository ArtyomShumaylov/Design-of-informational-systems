// Паттерн Декоратор — добавляет фильтрацию и сортировку поверх базового репозитория
class FilteringSortingDecorator {
    constructor(wrappedRepository) {
        this._wrapped = wrappedRepository;
        this._observable = new Observable();
        this._filterStrategy = null;
        this._sortStrategy = null;
    }

    // Делегирование методов Наблюдателя
    subscribe(observer) {
        this._observable.subscribe(observer);
    }

    unsubscribe(observer) {
        this._observable.unsubscribe(observer);
    }

    _notify() {
        this._observable.notify(this.getAll());
    }

    // Делегирование CRUD базовому репозиторию
    add(data) {
        const result = this._wrapped.add(data);
        this._notify();
        return result;
    }

    update(id, data) {
        const result = this._wrapped.update(id, data);
        this._notify();
        return result;
    }

    delete(id) {
        this._wrapped.delete(id);
        this._notify();
    }

    getById(id) {
        return this._wrapped.getById(id);
    }

    getCount() {
        return this._wrapped.getCount();
    }

    // Переопределённые методы с применением стратегий
    getAll() {
        let list = this._wrapped.getAll();

        if (this._filterStrategy) {
            list = this._filterStrategy.apply(list);
        }

        if (this._sortStrategy) {
            list = this._sortStrategy.apply(list);
        }

        return list;
    }

    getKNShortList(k, n) {
        let list = this._wrapped.getKNShortList(k, n);

        if (this._filterStrategy) {
            list = this._filterStrategy.apply(list);
        }

        if (this._sortStrategy) {
            list = this._sortStrategy.apply(list);
        }

        return list;
    }

    // Методы для установки стратегий
    setFilterStrategy(strategy) {
        this._filterStrategy = strategy;
        this._notify();
    }

    setSortStrategy(strategy) {
        this._sortStrategy = strategy;
        this._notify();
    }
}