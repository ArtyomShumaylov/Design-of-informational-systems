// Контроллер для редактирования читателя
class EditController {
    constructor(repository, view) {
        this._repository = repository;
        this._view = view;
        this._currentId = null;
    }

    openForm(id) {
        // Устанавливаем свой callback перед открытием формы
        this._view.setOnSaveCallback((data) => this.saveReader(data));
        this._currentId = id;
        const reader = this._repository.getById(id);
        if (reader) {
            this._view.show();
            this._view.fillForm(reader);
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
        
        if (!ReaderShort.validateFio(data.fio)) {
            errors.fio = 'ФИО должно содержать только буквы и быть не короче 2 символов';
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
            errors.registrationDate = 'Неверная дата';
        }
        
        return {
            isValid: Object.keys(errors).length === 0,
            errors: errors
        };
    }
}