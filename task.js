const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTask');
const taskList = document.getElementById('taskList');
const tabs = document.querySelectorAll('.tab');
const taskCount = document.getElementById('taskCount');
const completedCount = document.getElementById('completedCount');

let tasks = [];

// Add new task
addTaskBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if (text === '') return;

  const task = {
    id: Date.now(),
    text,
    completed: false
  };

  tasks.push(task);
  taskInput.value = '';
  renderTasks();
});

// Toggle completed
taskList.addEventListener('change', (e) => {
  if (e.target.type === 'checkbox') {
    const id = parseInt(e.target.closest('li').dataset.id);
    const task = tasks.find(t => t.id === id);
    task.completed = e.target.checked;
    renderTasks();
  }
});

// Delete task
taskList.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const id = parseInt(e.target.closest('li').dataset.id);
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
  }
});

// Filter tabs
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderTasks(tab.dataset.filter);
  });
});

// Render tasks
function renderTasks(filter = 'all') {
  taskList.innerHTML = '';

  let filtered = tasks;
  if (filter === 'active') filtered = tasks.filter(t => !t.completed);
  if (filter === 'completed') filtered = tasks.filter(t => t.completed);

  filtered.forEach(task => {
    const li = document.createElement('li');
    li.dataset.id = task.id;
    li.className = task.completed ? 'completed' : '';

    li.innerHTML = `
      <input type="checkbox" ${task.completed ? 'checked' : ''}>
      <span class="task-text">${task.text}</span>
      <button class="delete-btn">Delete</button>
    `;

    taskList.appendChild(li);
  });

  taskCount.textContent = `${tasks.length} tasks`;
  completedCount.textContent = `${tasks.filter(t => t.completed).length} completed`;
}
