
// Класс для отрисовки полученных от конттроллера комманд

// View - НЕ наследуется от Observer, просто имеет метод update
// Observable вызывает update у любого объекта с таким методом
class MainView {
    constructor() {
        this._tbody = document.getElementById('readers-tbody');
        this._addBtn = document.getElementById('add-reader-btn');
        this._filterInput = document.getElementById('filter-input');
        this._filterField = document.getElementById('filter-field');
        this._sortField = document.getElementById('sort-field');
        this._sortDir = document.getElementById('sort-dir');
        this._controller = null;

        this._exportJsonBtn = document.getElementById('export-json-btn');
        this._exportYamlBtn = document.getElementById('export-yaml-btn');
        this._importJsonInput = document.getElementById('import-json-input');
        this._importYamlInput = document.getElementById('import-yaml-input');
        this._clearDbBtn = document.getElementById('clear-db-btn');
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

        this._exportJsonBtn.addEventListener('click', () => this._controller.exportJson());
        this._exportYamlBtn.addEventListener('click', () => this._controller.exportYaml());
        this._importJsonInput.addEventListener('change', (e) => this._controller.importJson(e.target.files[0]));
        this._importYamlInput.addEventListener('change', (e) => this._controller.importYaml(e.target.files[0]));
        this._clearDbBtn.addEventListener('click', () => this._controller.clearDatabase());
    }

    // Вызывается Observable через делегирование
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
            tr.querySelector('.btn-detail').addEventListener('click', () => this._controller.openDetail(reader.id));
            tr.querySelector('.btn-edit').addEventListener('click', () => this._controller.openEditForm(reader.id));
            tr.querySelector('.btn-delete').addEventListener('click', () => this._controller.deleteReader(reader.id));
            this._tbody.appendChild(tr);
        });
    }
}