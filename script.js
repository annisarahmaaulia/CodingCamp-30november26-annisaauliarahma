// ================= CHALLENGE 1: LIGHT / DARK MODE =================
const themeToggleBtn = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('dashboard_theme');

if (savedTheme === 'dark') {
  document.body.classList.add('dark-mode');
  themeToggleBtn.textContent = '☀️ Light Mode';
}

themeToggleBtn.addEventListener('click', function () {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  themeToggleBtn.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
  localStorage.setItem('dashboard_theme', isDark ? 'dark' : 'light');
});

// ================= GREETING + CHALLENGE 2: CUSTOM NAME =================
let userName = localStorage.getItem('dashboard_username') || 'Annisa';
const editNameBtn = document.getElementById('edit-name-btn');

function updateDateTime() {
  const now = new Date();

  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  document.getElementById('clock').textContent = hours + ':' + minutes + ':' + seconds;

  const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('date').textContent = now.toLocaleDateString('en-US', dateOptions);

  const hour = now.getHours();
  let greeting = 'Good Morning';
  if (hour >= 12 && hour < 18) {
    greeting = 'Good Afternoon';
  } else if (hour >= 18 || hour < 4) {
    greeting = 'Good Evening';
  }

  const displayGreeting = userName ? greeting + ', ' + userName : greeting;
  document.getElementById('greeting').textContent = displayGreeting;
}

editNameBtn.addEventListener('click', function () {
  const newName = prompt('Masukkan nama Anda untuk sapaan:', userName);
  if (newName !== null) {
    userName = newName.trim();
    localStorage.setItem('dashboard_username', userName);
    updateDateTime();
  }
});

setInterval(updateDateTime, 1000);
updateDateTime();

// ================= FOCUS TIMER (25 MINUTES) =================
let remainingSeconds = 25 * 60;
let intervalId = null;

const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');

function renderTimer() {
  const mins = String(Math.floor(remainingSeconds / 60)).padStart(2, '0');
  const secs = String(remainingSeconds % 60).padStart(2, '0');
  timerDisplay.textContent = mins + ':' + secs;
}

startBtn.addEventListener('click', function () {
  if (intervalId !== null) return;
  intervalId = setInterval(function () {
    if (remainingSeconds > 0) {
      remainingSeconds--;
      renderTimer();
    } else {
      clearInterval(intervalId);
      intervalId = null;
      alert('Waktu fokus 25 menit telah selesai!');
    }
  }, 1000);
});

stopBtn.addEventListener('click', function () {
  clearInterval(intervalId);
  intervalId = null;
});

resetBtn.addEventListener('click', function () {
  clearInterval(intervalId);
  intervalId = null;
  remainingSeconds = 25 * 60;
  renderTimer();
});

// ================= TO-DO LIST (ADD, EDIT, DONE, DELETE + CHALLENGE 3: PREVENT DUPLICATE) =================
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const taskError = document.getElementById('task-error');

let tasks = JSON.parse(localStorage.getItem('tasks_data')) || [
  { text: 'Belajar', completed: false },
  { text: 'Mengaji', completed: false }
];

function renderTasks() {
  localStorage.setItem('tasks_data', JSON.stringify(tasks));
  taskList.innerHTML = '';

  tasks.forEach(function (task, index) {
    const li = document.createElement('li');
    li.className = 'task-item';

    const span = document.createElement('span');
    span.className = task.completed ? 'task-text completed' : 'task-text';
    span.textContent = task.text;

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    // Tombol Done / Undo
    const doneBtn = document.createElement('button');
    doneBtn.type = 'button';
    doneBtn.className = 'btn btn-done';
    doneBtn.textContent = task.completed ? 'Undo' : 'Done';
    doneBtn.addEventListener('click', function () {
      tasks[index].completed = !tasks[index].completed;
      renderTasks();
    });

    // Tombol Edit (Wajib MVP)
    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'btn btn-edit';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', function () {
      const updatedText = prompt('Edit tugas:', task.text);
      if (updatedText !== null) {
        const trimmed = updatedText.trim();
        if (!trimmed) return;
        const isDuplicate = tasks.some(function (t, i) {
          return i !== index && t.text.toLowerCase() === trimmed.toLowerCase();
        });
        if (isDuplicate) {
          alert('Tugas dengan nama yang sama sudah ada!');
          return;
        }
        tasks[index].text = trimmed;
        renderTasks();
      }
    });

    // Tombol Delete
    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn btn-delete';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', function () {
      tasks.splice(index, 1);
      renderTasks();
    });

    actions.append(doneBtn, editBtn, deleteBtn);
    li.append(span, actions);
    taskList.appendChild(li);
  });
}

taskForm.addEventListener('submit', function (e) {
  e.preventDefault();
  taskError.textContent = '';
  const value = taskInput.value.trim();
  if (!value) return;

  // Challenge 3: Prevent duplicate tasks
  const isDuplicate = tasks.some(function (t) {
    return t.text.toLowerCase() === value.toLowerCase();
  });

  if (isDuplicate) {
    taskError.textContent = 'Tugas "' + value + '" sudah ada di daftar!';
    return;
  }

  tasks.push({ text: value, completed: false });
  taskInput.value = '';
  renderTasks();
});

renderTasks();

// ================= QUICK LINKS =================
const linkForm = document.getElementById('link-form');
const linkNameInput = document.getElementById('link-name');
const linkUrlInput = document.getElementById('link-url');
const linksContainer = document.getElementById('links-container');

let links = JSON.parse(localStorage.getItem('links_data')) || [
  { name: 'Google', url: 'https://google.com' },
  { name: 'Gmail', url: 'https://mail.google.com' },
  { name: 'Calendar', url: 'https://calendar.google.com' }
];

function renderLinks() {
  localStorage.setItem('links_data', JSON.stringify(links));
  linksContainer.innerHTML = '';

  links.forEach(function (item, index) {
    const wrapper = document.createElement('div');
    wrapper.className = 'link-item';

    const anchor = document.createElement('a');
    anchor.className = 'link-btn';
    anchor.href = item.url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.textContent = item.name;

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'link-remove';
    removeBtn.title = 'Hapus link';
    removeBtn.textContent = '×';
    removeBtn.addEventListener('click', function () {
      links.splice(index, 1);
      renderLinks();
    });

    wrapper.append(anchor, removeBtn);
    linksContainer.appendChild(wrapper);
  });
}

linkForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const name = linkNameInput.value.trim();
  let url = linkUrlInput.value.trim();

  if (!name || !url) return;

  if (!/^https?:\/\//i.test(url)) {
    url = 'https://' + url;
  }

  links.push({ name: name, url: url });
  linkNameInput.value = '';
  linkUrlInput.value = '';
  renderLinks();
});

renderLinks();
