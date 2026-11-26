window.TasksApp = window.TasksApp || {};

(function (App) {
    const STORAGE_KEY = 'gerenciador-tarefas';

    App.store = {
        load() {
            try {
                const saved = localStorage.getItem(STORAGE_KEY);
                if (!saved) return [];

                const parsed = JSON.parse(saved);
                if (!Array.isArray(parsed)) return [];

                return parsed
                    .filter((task) => task && typeof task.title === 'string' && task.title.trim())
                    .map((task, index) => ({
                        id: typeof task.id === 'string' ? task.id : `task-${Date.now()}-${index}`,
                        title: task.title.trim().slice(0, 120),
                        done: Boolean(task.done),
                        createdAt: Number(task.createdAt) || Date.now()
                    }));
            } catch {
                return [];
            }
        },

        save(tasks) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
            } catch {
                return;
            }
        }
    };
})(window.TasksApp);
