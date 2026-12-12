
const form = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const categorySelect = document.querySelector("#category-select");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const formMessage = document.querySelector("#form-message");
const loadSampleButton = document.querySelector("#load-sample");
const loadMessage = document.querySelector("#load-message");

let categories = [];

async function loadCategories() {
  try {
    const response = await fetch("/categories");

    if (!response.ok) {
      throw new Error("Server answered " + response.status);
    }

    categories = await response.json();
  } catch (error) {
    formMessage.textContent = "Could not load categories: " + error.message;
  }
}

function updateTaskCount() {
  const totalTasks = document.querySelectorAll("#task-list li").length;
  const completedTasks = document.querySelectorAll("#task-list li.done").length;

  taskCount.textContent = `${completedTasks} of ${totalTasks} done`;
}

function drawTasks(tasks) {
  taskList.textContent = "";

  for (const task of tasks) {
    const li = document.createElement("li");
    li.className = task.completed ? "card done" : "card";

    const title = document.createElement("span");
    title.textContent = task.title;

    const category = categories.find(function (item) {
      return item.id === task.categoryId;
    });

    title.textContent += category ? ` (${category.name})` : "";

    li.appendChild(title);

    const doneButton = document.createElement("button");
    doneButton.textContent = "Done";
    doneButton.type = "button";
    doneButton.className = "btn";

    doneButton.addEventListener("click", async () => {
      const response = await fetch(`/tasks/${task.id}`, {
        method: "PATCH"
      });

      if (response.ok) {
        loadTasks();
      }
    });

    li.appendChild(doneButton);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.type = "button";
    deleteButton.className = "btn btn-danger";

    deleteButton.addEventListener("click", async () => {
      const response = await fetch(`/tasks/${task.id}`, {
        method: "DELETE"
      });

      if (response.status === 204) {
        loadTasks();
      }
    });

    li.appendChild(deleteButton);

    taskList.appendChild(li);
  }

  updateTaskCount();
}

async function loadTasks() {
  try {
    const response = await fetch("/tasks");

    if (!response.ok) {
      throw new Error("Server answered " + response.status);
    }

    const tasks = await response.json();
    drawTasks(tasks);
  } catch (error) {
    formMessage.textContent = "Could not load tasks: " + error.message;
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const taskName = taskInput.value.trim();
  const categoryId = Number(categorySelect.value);

  const response = await fetch("/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: taskName,
      categoryId: categoryId
    })
  });

  const result = await response.json();

  if (!response.ok) {
    formMessage.textContent = result.error;
    return;
  }

  formMessage.textContent = "";
  taskInput.value = "";

  await loadTasks();
});

async function loadSampleTasks() {
  try {
    loadMessage.textContent = "Loading…";

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=5"
    );

    if (!response.ok) {
      throw new Error("Server answered " + response.status);
    }

    const todos = await response.json();

    for (const todo of todos) {
      const taskResponse = await fetch("/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: todo.title,
          categoryId: 1
        })
      });

      if (!taskResponse.ok) {
        throw new Error("Could not add a sample task.");
      }
    }

    loadMessage.textContent = `Loaded ${todos.length} sample tasks.`;
    await loadTasks();
  } catch (error) {
    loadMessage.textContent =
      "Could not load sample tasks: " + error.message;
  }
}

loadSampleButton.addEventListener("click", loadSampleTasks);

async function startBoard() {
  await loadCategories();
  await loadTasks();
}

startBoard();
