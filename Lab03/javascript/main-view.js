// javascript/main-view.js
class MainView {
    constructor() {
        this._tbody = document.getElementById('readers-tbody');
        this._addBtn = document.getElementById('add-reader-btn');
        this._filterInput = document.getElementById('filter-input');
        this._filterField = document.getElementById('filter-field');
        this._sortField = document.getElementById('sort-field');
        this._sortDir = document.getElementById('sort-dir');
        this._controller = null;

        // Надёжное делегирование событий для всей таблицы
        this._tbody.addEventListener('click', (event) => {
            // Находим саму кнопку, даже если кликнули по тексту внутри неё
            const button = event.target.closest('button');
            if (!button) return; // Кликнули не по кнопке

            // Получаем ID и гарантированно превращаем его в число
            const id = parseInt(button.dataset.id, 10);
            if (!id) return;

            // Вызываем нужный метод контроллера
            if (button.classList.contains('btn-detail')) {
                this._controller.openDetail(id);
            } else if (button.classList.contains('btn-edit')) {
                this._controller.openEditForm(id);
            } else if (button.classList.contains('btn-delete')) {
                this._controller.deleteReader(id);
            }
        });
    }

    setController(controller) {
        this._controller = controller;

        this._addBtn.addEventListener('click', () => this._controller.openAddForm());

        this._filterInput.addEventListener('input', () => {
            this._controller.applyFilter(this._filterField.value, this._filterInput.value);
        });
        this._filterField.addEventListener('change', () => {
            this._controller.applyFilter(this._filterField.value, this._filterInput.value);
        });

        this._sortField.addEventListener('change', () => this._controller.applySort());
        this._sortDir.addEventListener('change', () => this._controller.applySort());
    }

    update(readers) {
        this._tbody.innerHTML = '';
        readers.forEach(reader => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${reader.fio}</td>
                <td>${reader.phone}</td>
                <td>${reader.registrationDate}</td>
                <td>
                    <button class="btn btn-detail" data-id="${reader.id}">Подробнее</button>
                    <button class="btn btn-edit" data-id="${reader.id}">Изменить</button>
                    <button class="btn btn-delete" data-id="${reader.id}">Удалить</button>
                </td>`;
            this._tbody.appendChild(tr);
        });
    }
}