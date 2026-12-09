const input = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

const STORAGE_KEY = 'tasks';

let currentFilter = 'all'; // 'all' | 'active' | 'done'

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(t =>
      t && typeof t.text === 'string' && typeof t.done === 'boolean'
    );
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

function getFilteredTasks(tasks) {
  if (currentFilter === 'active') return tasks.filter(t => !t.done);
  if (currentFilter === 'done')   return tasks.filter(t => t.done);
  return tasks;
}

function render() {
  const tasks = loadTasks();
  taskList.innerHTML = '';
  getFilteredTasks(tasks).forEach(task => {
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
    taskList.appendChild(li);
  });
}

function addTask() {
  const text = input.value.trim(); // 1
  
  if (!text) {                     // 2
    showError('Введите текст задачи — пустые задачи не добавляются.'); // 3
    return;                        // 4
  }
  
  clearError();                    // 5
  
  const tasks = loadTasks();       // 6
  tasks.unshift({ text, done: false });
  saveTasks(tasks);
  input.value = '';
  render();
}

addBtn.addEventListener('click', addTask);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTask();
});

render();

function showError(msg) {
  const err = document.getElementById('errorMsg'); // 1
  err.textContent = msg;                           // 2
  err.hidden = false;                              // 3
}

function clearError() {
  const err = document.getElementById('errorMsg'); // 1
  err.textContent = '';                            // 2
  err.hidden = true;                               // 3
}
function clearError() {
  const err = document.getElementById('errorMsg');
  err.textContent = '';
  err.hidden = true;
}

// ↓↓↓ ВСТАВИТЬ В КОНЕЦ ФАЙЛА ↓↓↓
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(b => {
      b.classList.toggle('active', b === btn);
    });
    render();
  });
});