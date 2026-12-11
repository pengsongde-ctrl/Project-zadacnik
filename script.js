// --- ЧИСТАЯ ЛОГИКА (доступна и в браузере, и в тестах) ---
const STORAGE_KEY = 'tasks';
let currentFilter = 'all';

function isValidTask(task) {
  return !!(
    task && 
    typeof task.text === 'string' && 
    task.text.trim() !== '' && 
    typeof task.done === 'boolean'
  );
}

function getFilteredTasks(tasks, filter = currentFilter) {
  if (filter === 'active') return tasks.filter(t => !t.done);
  if (filter === 'done')   return tasks.filter(t => t.done);
  return tasks;
}

// --- ЛОГИКА РАБОТЫ С DOM (только для браузера) ---
if (typeof document !== 'undefined') {
  const input = document.getElementById('taskInput');
  const addBtn = document.getElementById('addBtn');
  const taskList = document.getElementById('taskList');

  function loadTasks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(isValidTask);
    } catch (e) {
      console.warn('Не удалось прочитать задачи из localStorage:', e);
      return [];
    }
  }

  function saveTasks(tasks) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.warn('Не удалось сохранить задачи в localStorage:', e);
    }
  }

  function createTaskItem(task, tasks) {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'checkbox';
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => {
      task.done = checkbox.checked;
      saveTasks(tasks);
      render();
    });

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;

    const delBtn = document.createElement('button');
    delBtn.className = 'delete-btn';
    delBtn.textContent = '\u00D7';
    delBtn.addEventListener('click', () => {
      const idx = tasks.indexOf(task);
      if (idx !== -1) {
        tasks.splice(idx, 1);
        saveTasks(tasks);
        render();
      }
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(delBtn);
    return li;
  }

  function render() {
  const tasks = loadTasks();
  const filtered = getFilteredTasks(tasks);
  taskList.innerHTML = '';
  filtered.forEach(task => {
    taskList.appendChild(createTaskItem(task, tasks));
  });

  const emptyState = document.getElementById('emptyState');
  if (filtered.length === 0) {
    emptyState.textContent = tasks.length === 0
      ? 'Пока задач нет. Добавьте первую!'
      : 'В этом фильтре задач нет.';
    emptyState.hidden = false;
  } else {
    emptyState.hidden = true;
  }
}

  function addTask() {
    const text = input.value.trim();
    if (!text) {
      showError('Введите текст задачи — пустые задачи не добавляются.');
      return;
    }
    clearError();
    const tasks = loadTasks();
    tasks.unshift({ text, done: false });
    saveTasks(tasks);
    input.value = '';
    render();
  }

  addBtn.addEventListener('click', addTask);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') addTask();
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.toggle('active', b === btn);
      });
      render();
    });
  });

  function showError(msg) {
    const err = document.getElementById('errorMsg');
    err.textContent = msg;
    err.hidden = false;
  }

  function clearError() {
    const err = document.getElementById('errorMsg');
    err.textContent = '';
    err.hidden = true;
  }

  render();
}

// --- ЭКСПОРТ ДЛЯ ТЕСТОВ ---
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { isValidTask, getFilteredTasks };
}
