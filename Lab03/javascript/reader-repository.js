// Модель "Model" в MVC. 
// Модель - НЕ наследуется от Observable, использует делегирование
class ReaderRepository {
    constructor(storageKey = 'library_readers') {
        this._observable = new Observable(); // делегирование
        this._storageKey = storageKey;
        this._readers = this._load();
        this._filter = null;
        this._sort = null;
    }

    // Делегируем методы подписки
    subscribe(observer) {
        this._observable.subscribe(observer);
    }

    unsubscribe(observer) {
        this._observable.unsubscribe(observer);
    }

    _notify() {
        this._observable.notify(this.getAll());
    }

    _load() {
        const raw = localStorage.getItem(this._storageKey);
        if (raw) return JSON.parse(raw);
        const seed = [
            { id: 1, fio: 'Иванов Иван Иванович', phone: '+7 900 111-22-33', email: 'ivanov@mail.ru', address: 'г. Москва, ул. Ленина, 5', registrationDate: '2024-01-15' },
            { id: 2, fio: 'Петрова Анна Сергеевна', phone: '+7 901 222-33-44', email: 'petrova@mail.ru', address: 'г. Москва, ул. Мира, 12', registrationDate: '2024-03-20' },
            { id: 3, fio: 'Сидоров Пётр Петрович', phone: '+7 902 333-44-55', email: 'sidorov@mail.ru', address: 'г. Тверь, ул. Садовая, 1', registrationDate: '2023-11-02' }
        ];
        localStorage.setItem(this._storageKey, JSON.stringify(seed));
        return seed;
    }

    _save() {
        localStorage.setItem(this._storageKey, JSON.stringify(this._readers));
    }

    _nextId() {
        return this._readers.reduce((max, r) => Math.max(max, r.id), 0) + 1;
    }

    getAll() {
        let list = this._readers.map(r => new Reader(r.id, r.fio, r.phone, r.email, r.address, r.registrationDate));
        if (this._filter) {
            const { field, value } = this._filter;
            list = list.filter(r => String(r[field]).toLowerCase().includes(value.toLowerCase()));
        }
        if (this._sort) {
            const { field, direction } = this._sort;
            list.sort((a, b) => {
                const va = a[field], vb = b[field];
                const cmp = (typeof va === 'number') ? va - vb : String(va).localeCompare(String(vb));
                return direction === 'desc' ? -cmp : cmp;
            });
        }
        return list;
    }

    getById(id) {
        const r = this._readers.find(x => x.id === id);
        return r ? new Reader(r.id, r.fio, r.phone, r.email, r.address, r.registrationDate) : null;
    }

    getKNShortList(k, n) 
    {
        const fullList = this.getAll().slice(n * k, n * k + k);
        
        return fullList.map(reader => reader.toShort()); 
    }

    getCount() 
    {
        return this.getAll().length;
    }

    setFilter(field, value) 
    {
        this._filter = value ? { field, value } : null;
        this._notify();
    }

    setSort(field, direction = 'asc') {
        this._sort = field ? { field, direction } : null;
        this._notify();
    }

    add(data) {
        const id = this._nextId();
        const reader = new Reader(id, data.fio, data.phone, data.email, data.address, data.registrationDate);
        this._readers.push({ id, fio: reader.fio, phone: reader.phone, email: reader.email, address: reader.address, registrationDate: reader.registrationDate });
        this._save();
        this._notify();
        return reader;
    }

    update(id, data) {
        const idx = this._readers.findIndex(r => r.id === id);
        if (idx === -1) return false;
        this._readers[idx] = { id, fio: data.fio, phone: data.phone, email: data.email, address: data.address, registrationDate: data.registrationDate };
        this._save();
        this._notify();
        return true;
    }

    delete(id) {
        this._readers = this._readers.filter(r => r.id !== id);
        this._save();
        this._notify();
    }
}