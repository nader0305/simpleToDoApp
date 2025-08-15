const todos = [];

// BtnS
const addBtn = document.getElementById("addTask");
const tasksList = document.querySelector(".todo-items");
const todoInput = document.getElementById("todoInput");
const removeBtn = document.querySelector(".removeBtn");

let currentFilter = "all";

function getFilteredTodos() {
  if (currentFilter == "active") {
    return todos.filter((todo) => {
      return !todo.isCompleted;
    });
  } else if (currentFilter == "completed") {
    return todos.filter((todo) => {
      return todo.isCompleted;
    });
  } else {
    return todos;
  }
}
addBtn.addEventListener("click", function () {
  if (todoInput.value == "") {
    alert("Please enter a task");
    return;
  } else if (todos.find((todo) => todo.task == todoInput.value)) {
    alert("Task already exists");
    todoInput.value = "";
    return;
  }
  todos.push({
    id: todos.length,
    task: todoInput.value,
    isCompleted: false,
  });
  todoInput.value = "";
  displayTodos();
  getCountPendingTasks();
});
tasksList.addEventListener("click", function (event) {
  if (event.target.classList.contains("removeBtn")) {
    todoID = event.target.dataset.id;
    todos.splice(todoID - 1, 1);
    displayTodos();
    getCountPendingTasks();
  }
});
tasksList.addEventListener("click", function (event) {
  if (event.target.classList.contains("todoCheck")) {
    todoID = parseInt(event.target.dataset.id);
    let todo = todos.find((todo) => {
      return todo.id == todoID;
    });
    if (todo) {
      todo.isCompleted = event.target.checked ? true : false;
      displayTodos();
      getCountPendingTasks();
    }
  }
});
function displayTodos() {
  tasksList.innerHTML = "";
  getFilteredTodos().forEach((todo) => {
    todoChecked = todo.isCompleted ? "checked" : "active";
    tasksList.innerHTML += `<div class="todo-item d-flex justify-content-between" id="${todo.id}">
    <div class="d-flex align-items-center gap-2">
      <input type="checkbox" name="todo" class="todoCheck" ${todoChecked}  data-id="${todo.id}"/>
      <label>${todo.task}</label>
    </div>
      <button class="removeBtn" data-id="${todo.id}">X</button>
  </div>`;
  });
}

const links = document.querySelectorAll("ul li a");
links.forEach((link) => {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    currentFilter = link.innerHTML.toLowerCase();
    links.forEach((otherLinks) => {
      otherLinks.classList.remove("active");
    });
    link.classList.add("active");
    displayTodos();
    getCountPendingTasks();
  });
});

const pendingTasks = document.querySelector(".footer span");
function getCountPendingTasks() {
  let completedTasksCount = todos.filter((todo) => {
    return todo.isCompleted;
  }).length;
  let unCompletedTasksCount = todos.length - completedTasksCount;
  pendingTasks.innerHTML = `You have ${unCompletedTasksCount} pending tasks`;
}

const clearCompleted = document.querySelector(".clearCompleted");
clearCompleted.addEventListener("click", function () {
  let confirmed = confirm(
    "Are you sure you want to delete all completed tasks?"
  );
  if (confirmed) {
    for (let i = todos.length - 1; i >= 0; i--) {
      if (todos[i].isCompleted) {
        todos.splice(i, 1);
      }
    }
  }
  displayTodos();
  getCountPendingTasks();
});



const themeToggle = document.querySelector(".title button");
const body = document.body;

themeToggle.addEventListener("click", function() {
  body.classList.toggle("dark-theme");

  const moonIcon = themeToggle.querySelector("svg");
  if (body.classList.contains("dark-theme")) {
    moonIcon.classList.remove("fa-moon");
    moonIcon.classList.add("fa-sun");
  } else {
    moonIcon.classList.remove("fa-sun");
    moonIcon.classList.add("fa-moon");
  }
});

