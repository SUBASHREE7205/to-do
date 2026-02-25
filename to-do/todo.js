document.addEventListener("DOMContentLoaded", loadTasks);

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let tasks = getTasks();
    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks(tasks);
    input.value = "";
    loadTasks();
}

function loadTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let tasks = getTasks();

    tasks.forEach((task, index) => {
        taskList.innerHTML += `
            <li>
                <div>
                    <input type="checkbox"
                        ${task.completed ? "checked" : ""}
                        onchange="toggleComplete(${index})">
                    
                    <span class="${task.completed ? "completed" : ""}">
                        ${task.text}
                    </span>
                </div>

                <div>
                    <button onclick="editTask(${index})">Edit</button>
                    <button class="delete-btn" onclick="deleteTask(${index})">
                        Delete
                    </button>
                </div>
            </li>
        `;
    });
}

function toggleComplete(index) {
    let tasks = getTasks();
    tasks[index].completed = !tasks[index].completed;
    saveTasks(tasks);
    loadTasks();
}

function deleteTask(index) {
    let tasks = getTasks();
    tasks.splice(index, 1);
    saveTasks(tasks);
    loadTasks();
}

function editTask(index) {
    let tasks = getTasks();
    let updatedTask = prompt("Edit your task:", tasks[index].text);

    if (updatedTask !== null && updatedTask.trim() !== "") {
        tasks[index].text = updatedTask.trim();
        saveTasks(tasks);
        loadTasks();
    }
}