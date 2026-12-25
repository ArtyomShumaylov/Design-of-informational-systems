'use strict';

export class PublishersView {
    #root;
    #onEdit;
    #onDelete;

    constructor(rootElement, { onEdit, onDelete }) {
        this.#root = rootElement;
        this.#onEdit = onEdit;
        this.#onDelete = onDelete;
        this.#root.innerHTML = this.#template();
        this.#attachEvents();
    }

    #template() {
        return `
            <section class="entity-view">
                <h2>Издательства</h2>
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>ID</th><th>Название</th><th>Город</th><th>Действия</th>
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

    // метод, вызываемый Observer-ом
    update(publishers) {
        const tbody = this.#root.querySelector('[data-tbody]');
        tbody.innerHTML = publishers.map(p => {
            const short = p.getShort ? p.getShort() : p;
            return `
                <tr>
                    <td>${short.id}</td>
                    <td>${short.name}</td>
                    <td>${short.city}</td>
                    <td>
                        <button data-action="edit" data-id="${short.id}">✎</button>
                        <button data-action="delete" data-id="${short.id}">✕</button>
                    </td>
                </tr>
            `;
        }).join('');
    }
}