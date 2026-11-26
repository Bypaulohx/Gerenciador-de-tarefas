window.TasksApp = window.TasksApp || {};

(function (App) {
    let toastTimer = null;

    function createIcon(className) {
        const icon = document.createElement('i');
        icon.className = className;
        icon.setAttribute('aria-hidden', 'true');
        return icon;
    }

    function renderFilters(container, filters, active) {
        const fragment = document.createDocumentFragment();

        filters.forEach((filter) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = `chip${filter.id === active ? ' is-active' : ''}`;
            button.dataset.action = 'filter';
            button.dataset.filter = filter.id;
            button.setAttribute('aria-pressed', String(filter.id === active));
            button.textContent = filter.label;
            fragment.append(button);
        });

        container.replaceChildren(fragment);
    }

    function formatDate(timestamp) {
        return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short' }).format(new Date(timestamp));
    }

    function createAction(action, id, label, iconClass, extraClass = '') {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `icon-action ${extraClass}`.trim();
        button.dataset.action = action;
        button.dataset.id = id;
        button.setAttribute('aria-label', label);
        button.title = label;
        button.append(createIcon(iconClass));
        return button;
    }

    function createTaskItem(task, editing) {
        const item = document.createElement('li');
        item.className = `task-item${task.done ? ' is-done' : ''}`;
        item.dataset.id = task.id;

        const toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'toggle-task';
        toggle.dataset.action = 'toggle';
        toggle.dataset.id = task.id;
        toggle.setAttribute('aria-label', task.done ? `Desmarcar ${task.title}` : `Concluir ${task.title}`);
        toggle.setAttribute('aria-pressed', String(task.done));
        toggle.append(createIcon('bi bi-check2'));

        const content = document.createElement('div');
        content.className = 'task-content';

        if (editing) {
            const input = document.createElement('input');
            input.className = 'task-edit';
            input.type = 'text';
            input.maxLength = 120;
            input.value = task.title;
            input.dataset.id = task.id;
            input.setAttribute('aria-label', 'Editar tarefa');
            content.append(input);
        } else {
            const title = document.createElement('span');
            title.className = 'task-title';
            title.textContent = task.title;

            const date = document.createElement('span');
            date.className = 'task-date';
            date.textContent = formatDate(task.createdAt);

            content.append(title, date);
        }

        const actions = document.createElement('div');
        actions.className = 'task-actions';

        if (editing) {
            actions.append(
                createAction('save-edit', task.id, 'Salvar alterações', 'bi bi-check-lg'),
                createAction('cancel-edit', task.id, 'Cancelar edição', 'bi bi-x-lg')
            );
        } else {
            actions.append(
                createAction('edit', task.id, `Editar ${task.title}`, 'bi bi-pencil'),
                createAction('remove', task.id, `Remover ${task.title}`, 'bi bi-trash3', 'danger')
            );
        }

        item.append(toggle, content, actions);
        return item;
    }

    function renderTasks(container, tasks, editingId) {
        const fragment = document.createDocumentFragment();
        tasks.forEach((task) => fragment.append(createTaskItem(task, task.id === editingId)));
        container.replaceChildren(fragment);
    }

    function updateSummary(elements, stats) {
        const { total, done, visible } = stats;
        const percent = total ? Math.round((done / total) * 100) : 0;
        const noun = total === 1 ? 'tarefa' : 'tarefas';
        const doneLabel = total === 1 ? 'tarefa concluída' : 'tarefas concluídas';

        elements.count.textContent = visible === total ? `${total} ${noun}` : `${visible} de ${total} ${noun}`;
        elements.summary.textContent = total ? `${done} de ${total} ${doneLabel}` : 'Nenhuma tarefa cadastrada';
        elements.progress.setAttribute('aria-valuenow', String(percent));
        elements.progressBar.style.width = `${percent}%`;
    }

    function showToast(element, message) {
        clearTimeout(toastTimer);
        element.textContent = message;
        element.hidden = false;

        requestAnimationFrame(() => element.classList.add('is-visible'));

        toastTimer = setTimeout(() => {
            element.classList.remove('is-visible');
            element.hidden = true;
        }, 3000);
    }

    App.ui = {
        renderFilters,
        renderTasks,
        updateSummary,
        showToast
    };
})(window.TasksApp);
