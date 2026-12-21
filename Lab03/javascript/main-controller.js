// Контроллер главной страницы
class MainController 
{
    constructor(repository, mainView, detailView, formView) 
    {
        this._repository = repository;
        this._mainView = mainView;
        this._detailView = detailView;
        this._formView = formView;
        
        // MainView подписывается на уведомления от Repository
        this._repository.subscribe(this._mainView);
        
        // Связываем View с контроллером
        this._mainView.setController(this);
        this._detailView.setController(this);
        
        // Загружаем данные при старте
        this._mainView.update(this._repository.getAll());
        
        // Создаем контроллеры для форм (они НЕ вызывают setController на formView)
        this._addController = new AddController(repository, formView);
        this._editController = new EditController(repository, formView);
    }

    openAddForm() {
        this._formView.setTitle('Добавить читателя');
        this._addController.openForm();
    }

    openEditForm(id) {
        this._formView.setTitle('Редактировать читателя');
        this._editController.openForm(id);
    }

    openDetail(id) {
        const reader = this._repository.getById(id);
        if (reader) {
            this._detailView.show(reader);
        }
    }

    deleteReader(id) {
        if (confirm('Вы уверены, что хотите удалить этого читателя?')) {
            this._repository.delete(id);
        }
    }

    applyFilter(field, value) {
        this._repository.setFilter(field, value);
    }

    applySort() {
        const field = document.getElementById('sort-field').value;
        const direction = document.getElementById('sort-dir').value;
        this._repository.setSort(field, direction);
    }

    async exportJson() {
    const readers = await this._repository.getAll();
    JsonExporter.exportToFile(readers);
}

async exportYaml() {
    const readers = await this._repository.getAll();
    YamlExporter.exportToFile(readers);
}

async importJson(file) {
    try {
        const data = await JsonExporter.importFromFile(file);
        await this._repository.clear();
        for (const item of data) {
            await this._repository.add(item);
        }
        alert('Импорт JSON завершён успешно');
    } catch (error) {
        alert('Ошибка импорта: ' + error.message);
    }
}

async importYaml(file) {
    try {
        const data = await YamlExporter.importFromFile(file);
        await this._repository.clear();
        for (const item of data) {
            await this._repository.add(item);
        }
        alert('Импорт YAML завершён успешно');
    } catch (error) {
        alert('Ошибка импорта: ' + error.message);
    }
}

async clearDatabase() {
    if (confirm('Вы уверены, что хотите очистить базу данных?')) {
        await this._repository.clear();
    }
}

}