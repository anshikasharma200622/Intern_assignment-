const todoForm = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const errorMsg = document.getElementById('error-msg');
const taskList = document.getElementById('task-list');
const totalCount = document.getElementById('total-count');
const completedCount = document.getElementById('completed-count');

const trashSVG = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
    <line x1="10" y1="11" x2="10" y2="17"></line>
    <line x1="14" y1="11" x2="14" y2="17"></line>
  </svg>
`;

function updateStats() {
  const total = taskList.children.length;
  const completed = taskList.querySelectorAll('.task-item.completed').length;

  totalCount.textContent = total;
  completedCount.textContent = completed;
}

function createTaskElement(taskText, isCompleted = false) {
  const li = document.createElement('li');
  li.className = 'task-item';
  if (isCompleted) {
    li.classList.add('completed');
  }

  const leftDiv = document.createElement('div');
  leftDiv.className = 'task-left';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'task-checkbox';
  checkbox.checked = isCompleted;

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = taskText;

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.setAttribute('aria-label', 'Delete task');
  deleteBtn.innerHTML = trashSVG;

  // Toggle completed state, green row background, and strikethrough
  checkbox.addEventListener('change', () => {
    li.classList.toggle('completed', checkbox.checked);
    updateStats();
  });

  // Delete task
  deleteBtn.addEventListener('click', () => {
    li.remove();
    updateStats();
  });

  leftDiv.appendChild(checkbox);
  leftDiv.appendChild(span);
  li.appendChild(leftDiv);
  li.appendChild(deleteBtn);

  return li;
}

todoForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = taskInput.value.trim();

  // Prevent empty tasks
  if (text === '') {
    errorMsg.textContent = 'Please enter a task before adding.';
    return;
  }

  errorMsg.textContent = '';
  const newTask = createTaskElement(text);
  taskList.appendChild(newTask);

  taskInput.value = '';
  taskInput.focus();
  updateStats();
});

// Clear error message when user types
taskInput.addEventListener('input', () => {
  if (errorMsg.textContent !== '') {
    errorMsg.textContent = '';
  }
});
