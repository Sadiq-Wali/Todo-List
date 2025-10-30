

// DOM Elements
const addTaskButton = document.getElementById('addTaskButton');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const errorMessage = document.getElementById('errorMessage');

// Event Listeners
addTaskButton.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

// Load tasks from localStorage on page load
document.addEventListener('DOMContentLoaded', loadTasks);

// Add a new task
function addTask() {
  const taskText = taskInput.value.trim();

  // Error handling: empty input
  if (taskText === '') {
    showError('Please enter a task!');
    return;
  }

  // Clear any previous error
  clearError();

  // Create task elements
  const taskItem = createTaskElement(taskText, false);
  taskList.appendChild(taskItem);

  // Save to localStorage
  saveTasks();

  // Clear input
  taskInput.value = '';
}

// Create a task list item (<li>) with checkbox, text, and delete button
function createTaskElement(text, isCompleted) {
  const taskItem = document.createElement('li');
  taskItem.classList.add('task-item');
  if (isCompleted) taskItem.classList.add('completed');

  // Checkbox
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = isCompleted;
  checkbox.addEventListener('change', toggleComplete);

  // Task text
  const taskName = document.createElement('span');
  taskName.textContent = text;

  // Delete button
  const deleteButton = document.createElement('button');
  deleteButton.textContent = 'Delete';
  deleteButton.classList.add('delete-btn');
  deleteButton.addEventListener('click', deleteTask);

  // Append elements
  taskItem.appendChild(checkbox);
  taskItem.appendChild(taskName);
  taskItem.appendChild(deleteButton);

  return taskItem;
}

// Toggle task completion
function toggleComplete(e) {
  const taskItem = e.target.parentElement;
  taskItem.classList.toggle('completed');
  saveTasks();
}

// Delete a task
function deleteTask(e) {
  const taskItem = e.target.parentElement;
  taskList.removeChild(taskItem);
  saveTasks();
}

// Show error message
function showError(msg) {
  errorMessage.textContent = msg;
}

// Clear error message
function clearError() {
  errorMessage.textContent = '';
}

// === Local Storage Functions ===

// Save tasks to localStorage
function saveTasks() {
  const tasks = [];
  document.querySelectorAll('.task-item').forEach(item => {
    const text = item.querySelector('span').textContent;
    const isCompleted = item.classList.contains('completed');
    tasks.push({ text, isCompleted });
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.forEach(task => {
    const taskItem = createTaskElement(task.text, task.isCompleted);
    taskList.appendChild(taskItem);
  });
}