let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTaskCounter() {
  const counter = document.getElementById("taskCounter");

  if (!counter) return;

  const remaining = tasks.filter(task => !task.completed).length;

  counter.textContent =
    "Remaining tasks: " + remaining + " | Total tasks: " + tasks.length;
}

function displayTasks() {
  const taskList = document.getElementById("taskList");

  if (!taskList) return;

  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    if (task.completed) {
      li.classList.add("completed");
    }

    li.innerHTML = `
      <span>${task.text}</span>
      <div class="task-buttons">
        <button class="complete-btn" onclick="toggleTask(${index})">
          ${task.completed ? "Undo" : "Done"}
        </button>
        <button class="delete-btn" onclick="deleteTask(${index})">
          Delete
        </button>
      </div>
    `;

    taskList.appendChild(li);
  });

  updateTaskCounter();
}

function addTask() {
  const taskInput = document.getElementById("taskInput");

  if (!taskInput) return;

  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task first.");
    return;
  }

  tasks.push({
    text: taskText,
    completed: false
  });

  taskInput.value = "";

  saveTasks();
  displayTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;

  saveTasks();
  displayTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);

  saveTasks();
  displayTasks();
}

document.addEventListener("DOMContentLoaded", displayTasks);