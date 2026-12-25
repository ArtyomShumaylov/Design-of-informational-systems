'use strict';

export class LoansView {
    #root;
    #onEdit;
    #onDelete;
    #readersMap; // id -> fio
    #booksMap;   // id -> title

    constructor(rootElement, { onEdit, onDelete, readersMap = {}, booksMap = {} }) {
        this.#root = rootElement;
        this.#onEdit = onEdit;
        this.#onDelete = onDelete;
        this.#readersMap = readersMap;
        this.#booksMap = booksMap;
        this.#root.innerHTML = this.#template();
        this.#attachEvents();
    }

    setMaps(readersMap, booksMap) {
        this.#readersMap = readersMap;
        this.#booksMap = booksMap;
    }

    #template() {
        return `
            <section class="entity-view">
                <h2>Выдачи книг</h2>
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>ID</th><th>Читатель</th><th>Книга</th>
                            <th>Дата выдачи</th><th>Дата возврата</th><th>Статус</th><th>Действия</th>
                        </tr>
                    </thead>
                    <tbody data-tbody></tbody>
                </table>
            </section>
        `;
    }

    #attachEvents() {
        const tbody = this.#root.querySelector('[data-tbody]');
        tbody.addEventListener('click', (e) => {
            const btn = e.target.closest('button');
            if (!btn) return;
            const id = parseInt(btn.dataset.id, 10);
            if (btn.dataset.action === 'edit')   this.#onEdit(id);
            if (btn.dataset.action === 'delete') this.#onDelete(id);
        });
    }

    update(loans) {
        const tbody = this.#root.querySelector('[data-tbody]');
        tbody.innerHTML = loans.map(l => {
            const readerFio = this.#readersMap[l.getReaderId()] ?? '—';
            const bookTitle = this.#booksMap[l.getBookId()] ?? '—';
            const short = l.getShort ? l.getShort(readerFio, bookTitle) : l;
            return `
                <tr>
                    <td>${short.id}</td>
                    <td>${short.readerFio}</td>
                    <td>${short.bookTitle}</td>
                    <td>${l.getLoanDate()}</td>
                    <td>${l.getReturnDate() ?? '—'}</td>
                    <td>${short.status}</td>
                    <td>
                        <button data-action="edit" data-id="${short.id}">✎</button>
                        <button data-action="delete" data-id="${short.id}">✕</button>
                    </td>
                </tr>
            `;
        }).join('');
    }
}