// View для формы добавления/редактирования (модальное окно)
// Не хранит контроллер — принимает callback при открытии
class FormView {
    constructor() {
        this._modal = document.getElementById('form-modal');
        this._form = document.getElementById('reader-form');
        this._title = document.getElementById('form-title');
        this._closeBtn = this._modal.querySelector('.close');
        this._onSave = null; // callback, который устанавливает контроллер при открытии
        
        this._setupEventListeners();
    }

    setOnSaveCallback(callback) {
        this._onSave = callback;
    }

    _setupEventListeners() {
        this._closeBtn.addEventListener('click', () => this.hide());
        
        window.addEventListener('click', (e) => {
            if (e.target === this._modal) {
                this.hide();
            }
        });

        this._form.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = this._getFormData();
            if (this._onSave) {
                this._onSave(data);
            }
        });
    }

    show() {
        this._modal.style.display = 'block';
    }

    hide() {
        this._modal.style.display = 'none';
        this._clearErrors();
    }

    clearForm() {
        this._form.reset();
        this._clearErrors();
    }

    setTitle(title) {
        this._title.textContent = title;
    }

    fillForm(reader) {
        document.getElementById('fio').value = reader.fio;
        document.getElementById('phone').value = reader.phone;
        document.getElementById('email').value = reader.email;
        document.getElementById('address').value = reader.address;
        document.getElementById('registrationDate').value = reader.registrationDate;
    }

    _getFormData() {
        return {
            fio: document.getElementById('fio').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            address: document.getElementById('address').value,
            registrationDate: document.getElementById('registrationDate').value
        };
    }

    showErrors(errors) {
        this._clearErrors();
        
        Object.keys(errors).forEach(field => {
            const input = document.getElementById(field);
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error';
            errorDiv.textContent = errors[field];
            input.parentNode.appendChild(errorDiv);
        });
    }

    _clearErrors() {
        const errors = this._form.querySelectorAll('.error');
        errors.forEach(error => error.remove());
    }
}