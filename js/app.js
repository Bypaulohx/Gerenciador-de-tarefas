(function (App) {
    const FILTERS = [
        { id: 'all', label: 'Todas' },
        { id: 'active', label: 'Ativas' },
        { id: 'done', label: 'Concluídas' }
    ];

    const elements = {
        form: document.getElementById('task-form'),
        input: document.getElementById('task-input'),
        filters: document.getElementById('filters'),
        search: document.getElementById('search'),
        clearCompleted: document.getElementById('clear-completed'),
        count: document.getElementById('result-count'),
        list: document.getElementById('task-list'),
        empty: document.getElementById('empty-state'),
        emptyMessage: document.getElementById('empty-message'),
        summary: document.getElementById('summary'),
        progress: document.getElementById('progress'),
        progressBar: document.getElementById('progress-bar'),
        toast: document.getElementById('toast')
    };

    const state = {
        tasks: App.store.load(),
        filter: 'all',
        query: '',
        editingId: null
    };

    function normalize(value) {
        return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    }

    function toast(message) {
        App.ui.showToast(elements.toast, message);
    }

    function persist() {
        App.store.save(state.tasks);
    }

    function getVisibleTasks() {
        const term = normalize(state.query.trim());

        return state.tasks.filter((task) => {
            const matchesFilter = state.filter === 'all' || (state.filter === 'done' ? task.done : !task.done);
            return matchesFilter && (!term || normalize(task.title).includes(term));
        });
    }

    function emptyMessage() {
        if (state.query.trim()) return 'Nenhuma tarefa corresponde à busca.';
        if (state.filter === 'active') return 'Não há tarefas ativas no momento.';
        if (state.filter === 'done') return 'Nenhuma tarefa concluída ainda.';
        return 'Nada por aqui por enquanto. Adicione sua primeira tarefa.';
    }

    function render() {
        const visible = getVisibleTasks();
        const done = state.tasks.filter((task) => task.done).length;

        App.ui.renderFilters(elements.filters, FILTERS, state.filter);
        App.ui.renderTasks(elements.list, visible, state.editingId);
        App.ui.updateSummary({
            count: elements.count,
            summary: elements.summary,
            progress: elements.progress,
            progressBar: elements.progressBar
        }, {
            total: state.tasks.length,
            done,
            visible: visible.length
        });

        elements.empty.hidden = visible.length > 0;
        elements.emptyMessage.textContent = emptyMessage();
        elements.clearCompleted.disabled = done === 0;

        const editInput = elements.list.querySelector('.task-edit');
        if (editInput) {
            editInput.focus();
            editInput.select();
        }
    }

    function addTask(title) {
        state.tasks.unshift({
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            title,
            done: false,
            createdAt: Date.now()
        });
        persist();
        render();
        toast('Tarefa adicionada à lista.');
    }

    function findTask(id) {
        return state.tasks.find((task) => task.id === id);
    }

    function toggleTask(id) {
        const task = findTask(id);
        if (!task) return;

        task.done = !task.done;
        persist();
        render();
    }

    function removeTask(id) {
        const task = findTask(id);
        if (!task) return;

        state.tasks = state.tasks.filter((item) => item.id !== id);
        if (state.editingId === id) state.editingId = null;
        persist();
        render();
        toast('Tarefa removida.');
    }

    function saveEdit(id, value) {
        const task = findTask(id);
        if (!task) return;

        const title = value.trim();
        if (!title) {
            toast('A tarefa não pode ficar vazia.');
            elements.list.querySelector('.task-edit')?.focus();
            return;
        }

        task.title = title.slice(0, 120);
        state.editingId = null;
        persist();
        render();
        toast('Alterações salvas.');
    }

    function clearCompleted() {
        const total = state.tasks.filter((task) => task.done).length;
        if (!total) return;

        state.tasks = state.tasks.filter((task) => !task.done);
        state.editingId = null;
        persist();
        render();
        toast(`${total} ${total === 1 ? 'tarefa concluída removida' : 'tarefas concluídas removidas'}.`);
    }

    elements.form.addEventListener('submit', (event) => {
        event.preventDefault();

        const title = elements.input.value.trim();
        if (!title) {
            toast('Digite uma tarefa antes de adicionar.');
            elements.input.focus();
            return;
        }

        addTask(title);
        elements.form.reset();
        elements.input.focus();
    });

    elements.search.addEventListener('input', () => {
        state.query = elements.search.value;
        state.editingId = null;
        render();
    });

    elements.clearCompleted.addEventListener('click', clearCompleted);

    document.addEventListener('click', (event) => {
        const actionElement = event.target.closest('[data-action]');
        if (!actionElement) return;

        const { action, id } = actionElement.dataset;

        if (action === 'filter') {
            state.filter = actionElement.dataset.filter;
            state.editingId = null;
            render();
            return;
        }

        if (action === 'toggle') {
            toggleTask(id);
            return;
        }

        if (action === 'remove') {
            removeTask(id);
            return;
        }

        if (action === 'edit') {
            state.editingId = id;
            render();
            return;
        }

        if (action === 'save-edit') {
            saveEdit(id, elements.list.querySelector('.task-edit')?.value || '');
            return;
        }

        if (action === 'cancel-edit') {
            state.editingId = null;
            render();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (!event.target.matches('.task-edit')) return;

        if (event.key === 'Enter') {
            event.preventDefault();
            saveEdit(event.target.dataset.id, event.target.value);
        }

        if (event.key === 'Escape') {
            event.preventDefault();
            state.editingId = null;
            render();
        }
    });

    render();
})(window.TasksApp);
