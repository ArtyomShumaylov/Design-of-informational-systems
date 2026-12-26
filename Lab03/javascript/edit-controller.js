// Контроллер для редактирования читателя
class EditController {
    constructor(repository, view) {
        this._repository = repository;
        this._view = view;
        this._currentId = null;
    }

    openForm(id) {
        this._currentId = id;
        this._view.setOnSaveCallback((data) => this.saveReader(data));

        const reader = this._repository.getById(id);
        if (reader) {
            this._view.fillForm(reader);
            this._view.show();
        } else {
            alert('Читатель не найден');
        }
    }

    saveReader(data) {
        const validation = this._validate(data);
        if (!validation.isValid) {
            this._view.showErrors(validation.errors);
            return false;
        }

        this._repository.update(this._currentId, data);
        this._view.hide();
        return true;
    }

    _validate(data) {
        const errors = {};

        if (!ReaderShort.validateLastName(data.lastName)) {
            errors.lastName = 'Фамилия должна содержать только буквы и быть не короче 2 символов';
        }

        if (!ReaderShort.validateFirstName(data.firstName)) {
            errors.firstName = 'Имя должно содержать только буквы и быть не короче 2 символов';
        }

        if (!ReaderShort.validateMiddleName(data.middleName)) {
            errors.middleName = 'Отчество должно содержать только буквы и быть не короче 2 символов';
        }

        if (!ReaderShort.validatePhone(data.phone)) {
            errors.phone = 'Неверный формат телефона (пример: +7 900 111-22-33)';
        }

        if (!Reader.validateEmail(data.email)) {
            errors.email = 'Неверный формат email';
        }

        if (!Reader.validateAddress(data.address)) {
            errors.address = 'Адрес должен быть не короче 5 символов';
        }

        if (!Reader.validateDate(data.registrationDate)) {
            errors.registrationDate = 'Дата не может быть в будущем или ранее 1900 года';
        }

        // Проверка уникальности (исключая текущего редактируемого читателя)
        const allReaders = this._repository.getAll();

        const emailExists = allReaders.some(
            r => r.id !== this._currentId && r.email.toLowerCase() === data.email.toLowerCase()
        );
        if (emailExists) {
            errors.email = 'Читатель с таким email уже существует';
        }

        const phoneExists = allReaders.some(
            r => r.id !== this._currentId && r.phone === data.phone
        );
        if (phoneExists) {
            errors.phone = 'Читатель с таким телефоном уже существует';
        }

        return {
            isValid: Object.keys(errors).length === 0,
            errors: errors
        };
    }
}