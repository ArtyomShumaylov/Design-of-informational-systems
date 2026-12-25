'use strict';

export class BooksView {
    #root;
    #onEdit;
    #onDelete;
    #publishersMap; // id -> name

    constructor(rootElement, { onEdit, onDelete, publishersMap = {} }) {
        this.#root = rootElement;
        this.#onEdit = onEdit;
        this.#onDelete = onDelete;
        this.#publishersMap = publishersMap;
        this.#root.innerHTML = this.#template();
        this.#attachEvents();
    }

    setPublishersMap(map) { this.#publishersMap = map; }

    #template() {
        return `
            <section class="entity-view">
                <h2>Книги</h2>
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>ID</th><th>Название</th><th>ISBN</th>
                            <th>Год</th><th>Издательство</th><th>Действия</th>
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

    update(books) {
        const tbody = this.#root.querySelector('[data-tbody]');
        tbody.innerHTML = books.map(b => {
            const short = b.getShort ? b.getShort(this.#publishersMap[b.getPublisherId()] ?? '—') : b;
            return `
                <tr>
                    <td>${short.id}</td>
                    <td>${short.title}</td>
                    <td>${b.getIsbn ? b.getIsbn() : '—'}</td>
                    <td>${b.getYear ? b.getYear() : '—'}</td>
                    <td>${short.publisherName}</td>
                    <td>
                        <button data-action="edit" data-id="${short.id}">✎</button>
                        <button data-action="delete" data-id="${short.id}">✕</button>
                    </td>
                </tr>
            `;
        }).join('');
    }
}