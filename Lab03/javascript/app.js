document.addEventListener('DOMContentLoaded', () => {
    // базовый репозиторий
    const baseRepository = new ReaderRepository();
    
    // оборачивание в декоратор для сортировки и фильтра
    const repository = new FilteringSortingDecorator(baseRepository);
    
    // view-ы
    const mainView = new MainView();
    const detailView = new DetailView();
    const formView = new FormView();
    
    // создание контроллера
    const mainController = new MainController(repository, mainView, detailView, formView);
    
    console.log('Приложение запущено с Декоратором');
});