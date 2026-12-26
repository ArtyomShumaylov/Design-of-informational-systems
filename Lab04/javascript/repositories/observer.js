'use strict';

export class Observable {
    #subscribers = [];

    subscribe(subscriber) {
        if (typeof subscriber.update !== 'function') {
            throw new Error('Subscriber must have an update() method');
        }
        if (!this.#subscribers.includes(subscriber)) {
            this.#subscribers.push(subscriber);
        }
    }

    unsubscribe(subscriber) {
        const index = this.#subscribers.indexOf(subscriber);
        if (index !== -1) {
            this.#subscribers.splice(index, 1);
        }
    }

    notify(data) {
        this.#subscribers.forEach(subscriber => {
            subscriber.update(data);
        });
    }
}