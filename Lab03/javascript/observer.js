//Паттерн наблюдателя

// Субъект
class Observable {
    constructor() {
        this._observers = [];
    }

    subscribe(observer) {
        if (!this._observers.includes(observer)) {
            this._observers.push(observer);
        }
    }

    unsubscribe(observer) {
        this._observers = this._observers.filter(o => o !== observer);
    }

    notify(data) {
        this._observers.forEach(o => o.update(data));
    }
}

// Наблюдатель
class Observer {
    update(data) {
        throw new Error('Observer.update не реализован');
    }
}