// Репозиторий на основе IndexedDB
// ReaderRepDb из ЛР2, но без сервера
class ReaderRepositoryDB {
    constructor(dbName = 'LibraryDB', storeName = 'readers') {
        this._dbName = dbName;
        this._storeName = storeName;
        this._db = null;
        this._observable = new Observable();
    }

    // Инициализация БД
    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this._dbName, 1);

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains(this._storeName)) {
                    const store = db.createObjectStore(this._storeName, { 
                        keyPath: 'id', 
                        autoIncrement: true 
                    });
                    store.createIndex('fio', 'fio', { unique: false });
                    store.createIndex('phone', 'phone', { unique: false });
                }
            };

            request.onsuccess = (event) => {
                this._db = event.target.result;
                resolve(this);
            };

            request.onerror = (event) => {
                reject(event.target.error);
            };
        });
    }

    // Делегирование методов Observable
    subscribe(observer) {
        this._observable.subscribe(observer);
    }

    unsubscribe(observer) {
        this._observable.unsubscribe(observer);
    }

    _notify() {
        this.getAll().then(readers => {
            this._observable.notify(readers);
        });
    }

    // CRUD операции
    async getAll() {
        return new Promise((resolve, reject) => {
            const transaction = this._db.transaction([this._storeName], 'readonly');
            const store = transaction.objectStore(this._storeName);
            const request = store.getAll();

            request.onsuccess = () => {
                const readers = request.result.map(r => 
                    new Reader(r.id, r.fio, r.phone, r.email, r.address, r.registrationDate)
                );
                resolve(readers);
            };

            request.onerror = () => reject(request.error);
        });
    }

    async getById(id) {
        return new Promise((resolve, reject) => {
            const transaction = this._db.transaction([this._storeName], 'readonly');
            const store = transaction.objectStore(this._storeName);
            const request = store.get(id);

            request.onsuccess = () => {
                const r = request.result;
                resolve(r ? new Reader(r.id, r.fio, r.phone, r.email, r.address, r.registrationDate) : null);
            };

            request.onerror = () => reject(request.error);
        });
    }

    async add(data) {
        return new Promise((resolve, reject) => {
            const transaction = this._db.transaction([this._storeName], 'readwrite');
            const store = transaction.objectStore(this._storeName);
            
            const reader = {
                fio: data.fio,
                phone: data.phone,
                email: data.email,
                address: data.address,
                registrationDate: data.registrationDate
            };

            const request = store.add(reader);

            request.onsuccess = () => {
                reader.id = request.result;
                this._notify();
                resolve(new Reader(reader.id, reader.fio, reader.phone, reader.email, reader.address, reader.registrationDate));
            };

            request.onerror = () => reject(request.error);
        });
    }

    async update(id, data) {
        return new Promise((resolve, reject) => {
            const transaction = this._db.transaction([this._storeName], 'readwrite');
            const store = transaction.objectStore(this._storeName);
            
            const reader = {
                id: id,
                fio: data.fio,
                phone: data.phone,
                email: data.email,
                address: data.address,
                registrationDate: data.registrationDate
            };

            const request = store.put(reader);

            request.onsuccess = () => {
                this._notify();
                resolve(true);
            };

            request.onerror = () => reject(request.error);
        });
    }

    async delete(id) {
        return new Promise((resolve, reject) => {
            const transaction = this._db.transaction([this._storeName], 'readwrite');
            const store = transaction.objectStore(this._storeName);
            const request = store.delete(id);

            request.onsuccess = () => {
                this._notify();
                resolve(true);
            };

            request.onerror = () => reject(request.error);
        });
    }

    async getCount() {
        return new Promise((resolve, reject) => {
            const transaction = this._db.transaction([this._storeName], 'readonly');
            const store = transaction.objectStore(this._storeName);
            const request = store.count();

            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    // Очистка БД
    async clear() {
        return new Promise((resolve, reject) => {
            const transaction = this._db.transaction([this._storeName], 'readwrite');
            const store = transaction.objectStore(this._storeName);
            const request = store.clear();

            request.onsuccess = () => {
                this._notify();
                resolve();
            };

            request.onerror = () => reject(request.error);
        });
    }
}