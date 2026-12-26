// View модального окна формы добавления/редактирования
class FormView {
    constructor() {
        this._modal = document.getElementById('form-modal');
        this._form = document.getElementById('reader-form');
        this._title = document.getElementById('form-title');
        this._closeBtn = document.querySelector('#form-modal .close');
        this._onSaveCallback = null;

        this._closeBtn.addEventListener('click', () => this.hide());

        this._form.addEventListener('submit', (event) => {
            event.preventDefault();

            const data = {
                lastName: document.getElementById('lastName').value.trim(),
                firstName: document.getElementById('firstName').value.trim(),
                middleName: document.getElementById('middleName').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                email: document.getElementById('email').value.trim(),
                address: document.getElementById('address').value.trim(),
                registrationDate: document.getElementById('registrationDate').value
            };

            if (this._onSaveCallback) {
                this._onSaveCallback(data);
            }
        });
    }

    setOnSaveCallback(callback) {
        this._onSaveCallback = callback;
    }

    show() {
        // Устанавливаем максимальную дату — сегодня
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('registrationDate').setAttribute('max', today);
        this._modal.style.display = 'block';
    }

    hide() {
        this._modal.style.display = 'none';
        this.clearForm();
    }

    clearForm() {
        this._form.reset();
        this._clearErrors();
    }

    setTitle(text) {
        this._title.textContent = text;
    }

    fillForm(reader) {
        document.getElementById('lastName').value = reader.lastName;
        document.getElementById('firstName').value = reader.firstName;
        document.getElementById('middleName').value = reader.middleName;
        document.getElementById('phone').value = reader.phone;
        document.getElementById('email').value = reader.email;
        document.getElementById('address').value = reader.address;
        document.getElementById('registrationDate').value = reader.registrationDate;
        this._clearErrors();
    }

    showErrors(errors) {
        this._clearErrors();

        for (const [field, message] of Object.entries(errors)) {
            const errorElement = document.getElementById(`${field}-error`);
            if (errorElement) {
                errorElement.textContent = message;
                errorElement.style.display = 'block';
            }
        }
    }

    _clearErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        errorElements.forEach(el => {
            el.textContent = '';
            el.style.display = 'none';
        });
    }
}