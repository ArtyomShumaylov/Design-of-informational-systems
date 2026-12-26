// Точка входа — инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    // Базовый репозиторий
    const baseRepository = new ReaderRepository();

    // 2. Оборачиваем его в Декоратор для фильтрации и сортировки
    const repository = new FilteringSortingDecorator(baseRepository);

    // 3. Создаём View
    const mainView = new MainView();
    const detailView = new DetailView();
    const formView = new FormView();

    // 4. Создаём главный контроллер и передаём ему Декоратор
    const mainController = new MainController(repository, mainView, detailView, formView);

    console.log('Приложение запущено с Декоратором и Стратегиями');
});