'use strict';

import { ReaderRepository } from './repositories/reader-repository.js';
import { PublisherRepository } from './repositories/publisher-repository.js';
import { BookRepository } from './repositories/book-repository.js';
import { LoanRepository } from './repositories/loan-repository.js';

import { FilteringSortingDecorator } from './decorators/filtering-sorting-decorator.js';

import { PublishersController } from './controllers/publishers-controller.js';
import { BooksController } from './controllers/books-controller.js';
import { LoansController } from './controllers/loans-controller.js';
import { MainController } from './controllers/main-controller.js';

// ---------- Экспорт в JSON / YAML (заметка ЛР3) ----------
function exportToJSON(repository, filename) {
    const data = repository.getAll().map(e => e.toJSON());
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    downloadBlob(blob, filename);
}

function exportToYAML(repository, filename) {
    const data = repository.getAll().map(e => e.toJSON());
    const yaml = toSimpleYaml(data);
    const blob = new Blob([yaml], { type: 'text/yaml' });
    downloadBlob(blob, filename);
}

function toSimpleYaml(arr) {
    return arr.map(obj => {
        const lines = Object.entries(obj).map(([k, v]) => {
            const val = v === null ? 'null' : (typeof v === 'string' ? `"${v}"` : v);
            return `  ${k}: ${val}`;
        });
        return `- \n${lines.join('\n')}`;
    }).join('\n');
}

function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
}

// ---------- Инициализация ----------
document.addEventListener('DOMContentLoaded', () => {
    // «БД» — localStorage, имитирует СУБД (ЛР2 п.4)
    const readersRepo    = new FilteringSortingDecorator(new ReaderRepository());
    const publishersRepo = new FilteringSortingDecorator(new PublisherRepository());
    const booksRepo      = new FilteringSortingDecorator(new BookRepository());
    const loansRepo      = new FilteringSortingDecorator(new LoanRepository());

    // Контейнеры
    const publishersViewRoot = document.getElementById('publishers-view');
    const booksViewRoot      = document.getElementById('books-view');
    const loansViewRoot      = document.getElementById('loans-view');
    const formRoot           = document.getElementById('form-root');

    // Контроллеры (MVC)
    new PublishersController(publishersRepo, publishersViewRoot, formRoot);
    new BooksController(booksRepo, publishersRepo, booksViewRoot, formRoot);
    new LoansController(loansRepo, readersRepo, booksRepo, loansViewRoot, formRoot);

    // Главный контроллер (читатели) — уже был в ЛР3
    new MainController(readersRepo, document.getElementById('main-view'), formRoot);

    // ---------- Навигация между вкладками ----------
    const tabs = document.querySelectorAll('[data-tab]');
    const panels = document.querySelectorAll('[data-panel]');
    tabs.forEach(tab => tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(tab.dataset.tab).classList.add('active');
    }));

    // ---------- Кнопки экспорта ----------
    document.getElementById('export-readers-json')
        ?.addEventListener('click', () => exportToJSON(readersRepo, 'readers.json'));
    document.getElementById('export-readers-yaml')
        ?.addEventListener('click', () => exportToYAML(readersRepo, 'readers.yaml'));
    document.getElementById('export-publishers-json')
        ?.addEventListener('click', () => exportToJSON(publishersRepo, 'publishers.json'));
    document.getElementById('export-publishers-yaml')
        ?.addEventListener('click', () => exportToYAML(publishersRepo, 'publishers.yaml'));
    document.getElementById('export-books-json')
        ?.addEventListener('click', () => exportToJSON(booksRepo, 'books.json'));
    document.getElementById('export-books-yaml')
        ?.addEventListener('click', () => exportToYAML(booksRepo, 'books.yaml'));
    document.getElementById('export-loans-json')
        ?.addEventListener('click', () => exportToJSON(loansRepo, 'loans.json'));
    document.getElementById('export-loans-yaml')
        ?.addEventListener('click', () => exportToYAML(loansRepo, 'loans.yaml'));
});