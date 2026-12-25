// Паттерн Стратегия для фильтрации и сортировки

// Базовый интерфейс стратегии фильтрации
class FilterStrategy {
    apply(list) {
        throw new Error('Метод apply не реализован');
    }
}

// Стратегия фильтрации по полю
class FieldFilterStrategy extends FilterStrategy {
    constructor(field, value) {
        super();
        this._field = field;
        this._value = value;
    }

    apply(list) {
        if (!this._value) return list;
        return list.filter(item => 
            String(item[this._field]).toLowerCase().includes(this._value.toLowerCase())
        );
    }
}

// Базовый интерфейс стратегии сортировки
class SortStrategy {
    apply(list) {
        throw new Error('Метод apply не реализован');
    }
}

// Стратегия сортировки по полю
class FieldSortStrategy extends SortStrategy {
    constructor(field, direction = 'asc') {
        super();
        this._field = field;
        this._direction = direction;
    }

    apply(list) {
        if (!this._field) return list;
        const sorted = [...list];
        sorted.sort((a, b) => {
            const va = a[this._field], vb = b[this._field];
            const cmp = (typeof va === 'number') ? va - vb : String(va).localeCompare(String(vb));
            return this._direction === 'desc' ? -cmp : cmp;
        });
        return sorted;
    }
}