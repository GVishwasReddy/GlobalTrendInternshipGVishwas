const API_URL = 'http://localhost:5001/tasks';
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');
const loadingEl = document.getElementById('loading');
const errorEl = document.getElementById('error');
const filterBtns = document.querySelectorAll('.filter-btn');

let currentFilter = 'all';

async function fetchTasks() {
    showLoading(true);
    hideError();
    try {
        let url = API_URL;
        if (currentFilter !== 'all') {
            url += `?status=${currentFilter}`;
        }
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch tasks');
        const tasks = await response.json();
        renderTasks(tasks);
    } catch (err) {
        showError(err.message);
    } finally {
        showLoading(false);
    }
}

function renderTasks(tasks) {
    taskList.innerHTML = '';
    if (tasks.length === 0) {
        taskList.innerHTML = '<li>No tasks found.</li>';
        return;
    }
    
    tasks.forEach(task => {
        const li = document.createElement('li');
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'task-content';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => toggleTask(task.id, checkbox.checked));
        
        const titleSpan = document.createElement('span');
        titleSpan.className = `task-title ${task.completed ? 'completed-text' : ''}`;
        titleSpan.textContent = task.title;
        titleSpan.addEventListener('dblclick', () => editTask(task.id, task.title));
        
        contentDiv.appendChild(checkbox);
        contentDiv.appendChild(titleSpan);
        
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => deleteTask(task.id));
        
        li.appendChild(contentDiv);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

async function addTask(title) {
    showLoading(true);
    hideError();
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title })
        });
        if (!response.ok) throw new Error('Failed to add task');
        taskInput.value = '';
        fetchTasks();
    } catch (err) {
        showError(err.message);
        showLoading(false);
    }
}

async function toggleTask(id, completed) {
    hideError();
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ completed })
        });
        if (!response.ok) throw new Error('Failed to update task');
        fetchTasks();
    } catch (err) {
        showError(err.message);
    }
}

async function editTask(id, oldTitle) {
    const newTitle = prompt('Edit task title:', oldTitle);
    if (newTitle === null || newTitle.trim() === '' || newTitle.trim() === oldTitle) {
        return;
    }
    
    hideError();
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: newTitle.trim() })
        });
        if (!response.ok) throw new Error('Failed to update task title');
        fetchTasks();
    } catch (err) {
        showError(err.message);
    }
}

async function deleteTask(id) {
    hideError();
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        if (!response.ok) throw new Error('Failed to delete task');
        fetchTasks();
    } catch (err) {
        showError(err.message);
    }
}

taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = taskInput.value.trim();
    if (title) {
        addTask(title);
    }
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        fetchTasks();
    });
});

function showLoading(show) {
    if (show) {
        loadingEl.classList.remove('hidden');
    } else {
        loadingEl.classList.add('hidden');
    }
}

function showError(msg) {
    errorEl.textContent = msg;
    errorEl.classList.remove('hidden');
}

function hideError() {
    errorEl.textContent = '';
    errorEl.classList.add('hidden');
}

fetchTasks();
