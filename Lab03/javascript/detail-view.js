// View для отображения полной информации о читателе (модальное окно)
class DetailView {
    constructor() {
        this._modal = document.getElementById('detail-modal');
        this._content = document.getElementById('detail-content');
        this._closeBtn = this._modal.querySelector('.close');
        this._controller = null;
        
        this._setupEventListeners();
    }

    setController(controller) {
        this._controller = controller;
    }

    _setupEventListeners() {
        this._closeBtn.addEventListener('click', () => this.hide());
        
        window.addEventListener('click', (e) => {
            if (e.target === this._modal) {
                this.hide();
            }
        });
    }

    show(reader) {
        this._content.innerHTML = `
            <p><strong>ФИО:</strong> ${reader.fio}</p>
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