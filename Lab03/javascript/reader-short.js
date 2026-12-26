// Краткая информация о читателе (делегирование от Reader)
class ReaderShort {
    constructor(id, lastName, firstName, middleName, phone) {
        this._id = id;
        this._lastName = lastName;
        this._firstName = firstName;
        this._middleName = middleName;
        this._phone = phone;
    }

    get id() { return this._id; }
    get lastName() { return this._lastName; }
    get firstName() { return this._firstName; }
    get middleName() { return this._middleName; }
    get phone() { return this._phone; }

    // Объединённое ФИО для отображения
    get fullName() {
        return `${this._lastName} ${this._firstName} ${this._middleName}`;
    }

    // Валидация фамилии
    static validateLastName(value) {
        if (!value || typeof value !== 'string') return false;
        const trimmed = value.trim();
        if (trimmed.length < 2) return false;
        return /^[А-Яа-яЁёA-Za-z\s\-]+$/.test(trimmed);
    }

    // Валидация имени
    static validateFirstName(value) {
        if (!value || typeof value !== 'string') return false;
        const trimmed = value.trim();
        if (trimmed.length < 2) return false;
        return /^[А-Яа-яЁёA-Za-z\s\-]+$/.test(trimmed);
    }

    // Валидация отчества
    static validateMiddleName(value) {
        if (!value || typeof value !== 'string') return false;
        const trimmed = value.trim();
        if (trimmed.length < 2) return false;
        return /^[А-Яа-яЁёA-Za-z\s\-]+$/.test(trimmed);
    }

    // Валидация телефона
    static validatePhone(value) {
        if (!value || typeof value !== 'string') return false;
        return /^\+7\s\d{3}\s\d{3}-\d{2}-\d{2}$/.test(value.trim());
    }

    toShortString() {
        return this.fullName;
    }
}