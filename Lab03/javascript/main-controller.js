// Главный контроллер — связывает Model и View
class MainController {
    constructor(repository, mainView, detailView, formView) {
        this._repository = repository;
        this._mainView = mainView;
        this._detailView = detailView;
        this._formView = formView;

        // Подписка View на уведомления от репозитория (Наблюдатель)
        this._repository.subscribe(this._mainView);

        this._mainView.setController(this);
        this._detailView.setController(this);

        // Первичная загрузка данных
        this._mainView.update(this._repository.getAll());

        // Создание контроллеров для форм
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
            this._detailView.showReader(reader);
        }
    }

    deleteReader(id) {
        if (confirm('Вы уверены, что хотите удалить этого читателя?')) {
            this._repository.delete(id);
        }
    }

    applyFilter(field, value) {
        if (this._repository instanceof FilteringSortingDecorator) {
            const strategy = new FieldFilterStrategy(field, value);
            this._repository.setFilterStrategy(strategy);
        }
    }

    applySort() {
        if (this._repository instanceof FilteringSortingDecorator) {
            const field = document.getElementById('sort-field').value;
            const direction = document.getElementById('sort-dir').value;
            const strategy = new FieldSortStrategy(field, direction);
            this._repository.setSortStrategy(strategy);
        }
    }
}