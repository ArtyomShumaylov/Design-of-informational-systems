// Краткая версия читателя
class ReaderShort {
    constructor(id, fio, phone) {
        this._id = id;
        this._fio = fio;
        this._phone = phone;
    }

    get id() { return this._id; }
    get fio() { return this._fio; }
    get phone() { return this._phone; }

    static validateFio(value) {
        return typeof value === 'string' && /^[А-ЯЁа-яё\s-]{2,}$/.test(value.trim());
    }

    static validatePhone(value) {
        return typeof value === 'string' && /^\+?[78][\s(-]*\d{3}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}$/.test(value.trim());
    }

    toShortString() {
        return `${this._fio}, ${this._phone}`;
    }
}