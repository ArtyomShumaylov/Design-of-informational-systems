// Базовый репозиторий — только CRUD, без фильтрации и сортировки
// Реализует паттерн Наблюдатель через делегирование к Observable
class ReaderRepository {
    constructor(storageKey = 'library_readers') {
        this._storageKey = storageKey;
        this._readers = this._load();
        this._observable = new Observable();
    }

    // Загрузка данных из localStorage
    _load() {
        const raw = localStorage.getItem(this._storageKey);
        if (raw) return JSON.parse(raw);
        
        // Стартовый сид данных
        const seed = [
            { id: 1, fio: 'Иванов Иван Иванович', phone: '+7 900 111-22-33', email: 'ivanov@mail.ru', address: 'г. Москва, ул. Ленина, 5', registrationDate: '2024-01-15' },
            { id: 2, fio: 'Петрова Анна Сергеевна', phone: '+7 901 222-33-44', email: 'petrova@mail.ru', address: 'г. Москва, ул. Мира, 12', registrationDate: '2024-03-20' },
            { id: 3, fio: 'Сидоров Пётр Петрович', phone: '+7 902 333-44-55', email: 'sidorov@mail.ru', address: 'г. Тверь, ул. Садовая, 1', registrationDate: '2023-11-02' }
        ];
        localStorage.setItem(this._storageKey, JSON.stringify(seed));
        return seed;
    }

    // Сохранение в localStorage
    _save() {
        localStorage.setItem(this._storageKey, JSON.stringify(this._readers));
    }

    // Генерация нового ID
    _nextId() {
        return this._readers.reduce((max, r) => Math.max(max, r.id), 0) + 1;
    }

    // Уведомление наблюдателей
    _notify() {
        this._observable.notify(this.getAll());
    }

    // Методы паттерна Наблюдатель
    subscribe(observer) {
        this._observable.subscribe(observer);
    }

    unsubscribe(observer) {
        this._observable.unsubscribe(observer);
    }

    // CRUD операции

    getAll() {
        return this._readers.map(r => 
            new Reader(r.id, r.fio, r.phone, r.email, r.address, r.registrationDate)
        );
    }

    getById(id) {
        const numId = parseInt(id, 10);
        const r = this._readers.find(x => x.id === numId);
        
        return r ? new Reader(r.id, r.fio, r.phone, r.email, r.address, r.registrationDate) : null;
    }

    getKNShortList(k, n) {
        return this.getAll().slice(n * k, n * k + k);
    }

    getCount() {
        return this._readers.length;
    }

    add(data) {
        const id = this._nextId();
        const reader = new Reader(id, data.fio, data.phone, data.email, data.address, data.registrationDate);
        this._readers.push({ 
            id, 
            fio: reader.fio, 
            phone: reader.phone, 
            email: reader.email, 
            address: reader.address, 
            registrationDate: reader.registrationDate 
        });
        this._save();
        this._notify();
        return reader;
    }

    update(id, data) {
        const idx = this._readers.findIndex(r => r.id === id);
        if (idx === -1) return false;
        this._readers[idx] = { 
            id, 
            fio: data.fio, 
            phone: data.phone, 
            email: data.email, 
            address: data.address, 
            registrationDate: data.registrationDate 
        };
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
