(() => {
    const taskForm = document.getElementById('taskForm');
    const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');
    const themeToggle = document.getElementById('themeToggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

    // ------- Theme handling -------
    const setTheme = (dark) => {
        document.documentElement.dataset.theme = dark ? 'dark' : 'light';
        const sun = themeToggle.querySelector('.icon-sun');
        const moon = themeToggle.querySelector('.icon-moon');
        if (dark) {
            sun.hidden = true;
            moon.hidden = false;
        } else {
            sun.hidden = false;
            moon.hidden = true;
        }
    };
    const initTheme = () => {
        const stored = localStorage.getItem('zenflow-theme');
        if (stored) {
            setTheme(stored === 'dark');
        } else {
            setTheme(prefersDark.matches);
        }
    };
    themeToggle.addEventListener('click', () => {
        const isDark = document.documentElement.dataset.theme === 'dark';
        setTheme(!isDark);
        localStorage.setItem('zenflow-theme', !isDark ? 'dark' : 'light');
    });
    initTheme();

    // ------- Task handling -------
    const loadTasks = () => {
        const data = localStorage.getItem('zenflow-tasks');
        return data ? JSON.parse(data) : [];
    };
    const saveTasks = (tasks) => {
        localStorage.setItem('zenflow-tasks', JSON.stringify(tasks));
    };
    const renderTasks = () => {
        const tasks = loadTasks();
        taskList.innerHTML = '';
        tasks.forEach((task, idx) => {
            const li = document.createElement('li');
            li.className = 'task-item' + (task.completed ? ' completed' : '');
            li.setAttribute('data-index', idx);

            const checkboxBtn = document.createElement('button');
            checkboxBtn.className = 'task-action';
            checkboxBtn.setAttribute('aria-label', task.completed ? 'Mark as incomplete' : 'Mark as complete');
            checkboxBtn.innerHTML = `
                <svg viewBox="0 0 24 24" class="icon-check"><path d="M5 13l4 4L19 7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
            `;

            const textSpan = document.createElement('span');
            textSpan.className = 'task-text';
            textSpan.textContent = task.text;

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'task-action';
            deleteBtn.setAttribute('aria-label', 'Delete task');
            deleteBtn.innerHTML = `
                <svg viewBox="0 0 24 24" class="icon-delete"><path d="M3 6h18M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2m2 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
            `;

            const actionsDiv = document.createElement('div');
            actionsDiv.className = 'task-actions';
            actionsDiv.appendChild(checkboxBtn);
            actionsDiv.appendChild(deleteBtn);

            li.appendChild(textSpan);
            li.appendChild(actionsDiv);
            taskList.appendChild(li);

            // Event listeners
            checkboxBtn.addEventListener('click', () => toggleComplete(idx));
            deleteBtn.addEventListener('click', () => deleteTask(idx));
        });
    };

    const addTask = (text) => {
        const tasks = loadTasks();
        tasks.unshift({ text: text.trim(), completed: false });
        saveTasks(tasks);
        renderTasks();
    };

    const toggleComplete = (index) => {
        const tasks = loadTasks();
        tasks[index].completed = !tasks[index].completed;
        saveTasks(tasks);
        renderTasks();
    };

    const deleteTask = (index) => {
        const tasks = loadTasks();
        tasks.splice(index, 1);
        saveTasks(tasks);
        renderTasks();
    };

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = taskInput.value;
        if (text.trim()) {
            addTask(text);
            taskInput.value = '';
            taskInput.focus();
        }
    });

    // Initial render
    renderTasks();
})();
