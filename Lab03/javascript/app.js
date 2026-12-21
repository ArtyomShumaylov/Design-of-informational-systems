// Точка входа в приложение
document.addEventListener('DOMContentLoaded', () => {
    const repository = new ReaderRepository();
    const mainView = new MainView();
    const detailView = new DetailView();
    const formView = new FormView();
    
    const mainController = new MainController(repository, mainView, detailView, formView);
    
    console.log('Приложение запущено');
});