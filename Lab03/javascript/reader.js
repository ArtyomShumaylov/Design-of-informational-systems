// Полная информация о читателе (делегирование кратких полей в ReaderShort)
class Reader {
    constructor(id, lastName, firstName, middleName, phone, email, address, registrationDate) {
        this._short = new ReaderShort(id, lastName, firstName, middleName, phone);
        this._email = email;
        this._address = address;
        this._registrationDate = registrationDate;
    }

    // Делегирование кратких полей
    get id() { return this._short.id; }
    get lastName() { return this._short.lastName; }
    get firstName() { return this._short.firstName; }
    get middleName() { return this._short.middleName; }
    get phone() { return this._short.phone; }
    get fullName() { return this._short.fullName; }

    // Собственные поля
    get email() { return this._email; }
    get address() { return this._address; }
    get registrationDate() { return this._registrationDate; }

    // Валидация email
    static validateEmail(value) {
        if (!value || typeof value !== 'string') return false;
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
    }

    // Валидация адреса
    static validateAddress(value) {
        if (!value || typeof value !== 'string') return false;
        return value.trim().length >= 5;
    }

    // Валидация даты: не в будущем и не ранее 1900 года
    static validateDate(value) {
        if (!value || typeof value !== 'string') return false;
        const date = new Date(value);
        if (isNaN(date.getTime())) return false;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const minDate = new Date('1900-01-01');
        return date >= minDate && date <= today;
    }

    // Делегирование валидации
    static validateLastName(value) { return ReaderShort.validateLastName(value); }
    static validateFirstName(value) { return ReaderShort.validateFirstName(value); }
    static validateMiddleName(value) { return ReaderShort.validateMiddleName(value); }
    static validatePhone(value) { return ReaderShort.validatePhone(value); }

    toShort() { return this._short; }

    toJSON() {
        return {
            id: this._short.id,
            lastName: this._short.lastName,
            firstName: this._short.firstName,
            middleName: this._short.middleName,
            phone: this._short.phone,
            email: this._email,
            address: this._address,
            registrationDate: this._registrationDate
        };
    }

    static fromJSON(json) {
        return new Reader(
            json.id,
            json.lastName,
            json.firstName,
            json.middleName,
            json.phone,
            json.email,
            json.address,
            json.registrationDate
        );
    }
}