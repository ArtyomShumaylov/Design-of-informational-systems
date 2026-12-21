// Полная версия читателя. НЕ наследуется от ReaderShort, использует композицию
class Reader {
    constructor(id, fio, phone, email, address, registrationDate) {
        this._short = new ReaderShort(id, fio, phone); // делегирование
        this._email = email;
        this._address = address;
        this._registrationDate = registrationDate;
    }

    // Делегируем геттеры к _short
    get id() { return this._short.id; }
    get fio() { return this._short.fio; }
    get phone() { return this._short.phone; }
    get email() { return this._email; }
    get address() { return this._address; }
    get registrationDate() { return this._registrationDate; }

    // Маппер: получаем краткую версию
    toShort() {
        return this._short;
    }

    static validateEmail(value) {
        return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
    }

    static validateAddress(value) {
        return typeof value === 'string' && value.trim().length >= 5;
    }

    static validateDate(value) {
        return typeof value === 'string' && !isNaN(Date.parse(value));
    }

    static fromJson(jsonString) {
        const obj = JSON.parse(jsonString);
        return new Reader(obj.id, obj.fio, obj.phone, obj.email, obj.address, obj.registrationDate);
    }

    toJson() {
        return JSON.stringify({
            id: this._short.id,
            fio: this._short.fio,
            phone: this._short.phone,
            email: this._email,
            address: this._address,
            registrationDate: this._registrationDate
        });
    }

    equals(other) {
        return other instanceof Reader &&
            this._short.id === other._short.id &&
            this._short.fio === other._short.fio &&
            this._short.phone === other._short.phone;
    }

    toString() {
        return `${this._short.fio} | тел: ${this._short.phone} | ${this._email} | ${this._address} | рег.: ${this._registrationDate}`;
    }
}