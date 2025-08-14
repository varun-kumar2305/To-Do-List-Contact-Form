/* ===== To-Do List Script ===== */
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = task.completed ? 'completed' : '';
        li.innerHTML = `
            <span>${task.text}</span>
            <div>
                <button onclick="toggleTask(${index})">✔</button>
                <button class="delete-btn" onclick="deleteTask(${index})">✖</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

function addTask() {
    const text = taskInput.value.trim();
    if (text) {
        tasks.push({ text, completed: false });
        saveTasks();
        renderTasks();
        taskInput.value = '';
    }
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});
renderTasks();

/* ===== Contact Form Script ===== */
function showError(id, message) {
    const errorElement = document.getElementById(id);
    errorElement.textContent = message;
    if (message) {
        errorElement.classList.add("show");
    } else {
        errorElement.classList.remove("show");
    }
}

function validateName() {
    const name = document.getElementById("name");
    if (name.value.trim() === "") {
        showError("nameError", "Name is required.");
        name.classList.add("invalid");
        name.classList.remove("valid");
        return false;
    }
    showError("nameError", "");
    name.classList.add("valid");
    name.classList.remove("invalid");
    return true;
}

function validateEmail() {
    const email = document.getElementById("email");
    const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (email.value.trim() === "") {
        showError("emailError", "Email is required.");
        email.classList.add("invalid");
        email.classList.remove("valid");
        return false;
    } else if (!pattern.test(email.value.trim())) {
        showError("emailError", "Enter a valid email.");
        email.classList.add("invalid");
        email.classList.remove("valid");
        return false;
    }
    showError("emailError", "");
    email.classList.add("valid");
    email.classList.remove("invalid");
    return true;
}

function validateMessage() {
    const message = document.getElementById("message");
    if (message.value.trim() === "") {
        showError("messageError", "Message is required.");
        message.classList.add("invalid");
        message.classList.remove("valid");
        return false;
    } else if (message.value.trim().length < 10) {
        showError("messageError", "Message must be at least 10 characters.");
        message.classList.add("invalid");
        message.classList.remove("valid");
        return false;
    }
    showError("messageError", "");
    message.classList.add("valid");
    message.classList.remove("invalid");
    return true;
}

// Live validation while typing
document.getElementById("name").addEventListener("input", validateName);
document.getElementById("email").addEventListener("input", validateEmail);
document.getElementById("message").addEventListener("input", validateMessage);

// Final submit validation
document.getElementById("submitBtn").addEventListener("click", function(e) {
    e.preventDefault();
    if (validateName() & validateEmail() & validateMessage()) {
        alert("Form submitted successfully!");
    }
});
