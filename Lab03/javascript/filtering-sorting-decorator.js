class FilteringSortingDecorator {
    constructor(wrappedRepository) {
        this._wrapped = wrappedRepository;
        this._observable = new Observable(); // Свой Observable
        this._filterStrategy = null;
        this._sortStrategy = null;
    }

    // Методы делегирования базовому репозиторию
    add(data) {
        const result = this._wrapped.add(data);
        this._notify(); //Уведомление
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

    // Методы Наблюдателя
    subscribe(observer) {
        this._observable.subscribe(observer);
    }

    unsubscribe(observer) {
        this._observable.unsubscribe(observer);
    }

    _notify() {
        // Уведомляем наблюдателей данными из СВОЕГО getAll() (с фильтрацией и сортировкой)
        this._observable.notify(this.getAll());
    }

    // Методы с добавленным поведением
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

    getCount() {
        if (this._filterStrategy) {
            return this.getAll().length;
        }
        return this._wrapped.getCount();
    }

    setFilterStrategy(strategy) {
        this._filterStrategy = strategy;
        this._notify();
    }

    setSortStrategy(strategy) {
        this._sortStrategy = strategy;
        this._notify();
    }
}