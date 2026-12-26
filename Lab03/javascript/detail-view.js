// View модального окна с деталями читателя
class DetailView {
    constructor() {
        this._modal = document.getElementById('detail-modal');
        this._content = document.getElementById('detail-content');
        this._closeBtn = document.querySelector('#detail-modal .close');
        this._controller = null;

        this._closeBtn.addEventListener('click', () => this.hide());
    }

    setController(controller) {
        this._controller = controller;
    }

    showReader(reader) {
        this._content.innerHTML = `
            <h2>${reader.fullName}</h2>
            <p><strong>Фамилия:</strong> ${reader.lastName}</p>
            <p><strong>Имя:</strong> ${reader.firstName}</p>
            <p><strong>Отчество:</strong> ${reader.middleName}</p>
            <p><strong>Телефон:</strong> ${reader.phone}</p>
            <p><strong>Email:</strong> ${reader.email}</p>
            <p><strong>Адрес:</strong> ${reader.address}</p>
            <p><strong>Дата регистрации:</strong> ${reader.registrationDate}</p>
        `;
        this._modal.style.display = 'block';
    }

    hide() {
        this._modal.style.display = 'none';
    }
}