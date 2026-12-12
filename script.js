
const form = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const categorySelect = document.querySelector("#category-select");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const formMessage = document.querySelector("#form-message");
const loadSampleButton = document.querySelector("#load-sample");
const loadMessage = document.querySelector("#load-message");

console.log("Trail Board loaded. Form found?", form !== null);

function updateTaskCount() {
  const totalTasks = document.querySelectorAll("#task-list li").length;
  const completedTasks = document.querySelectorAll("#task-list li.done").length;

  taskCount.textContent = `${completedTasks} of ${totalTasks} done`;
}

function addTaskToPage(taskName, categoryName, completed = false) {
  const li = document.createElement("li");
  li.className = completed ? "card done" : "card";

  const span = document.createElement("span");
  span.textContent = `${taskName} (${categoryName})`;

  li.appendChild(span);

  const doneButton = document.createElement("button");
  doneButton.textContent = "Done";
  doneButton.type = "button";
  doneButton.className = "btn";

  doneButton.addEventListener("click", () => {
    li.classList.toggle("done");
    updateTaskCount();
  });

  li.appendChild(doneButton);

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.type = "button";
  deleteButton.className = "btn btn-danger";

  deleteButton.addEventListener("click", () => {
    li.remove();
    updateTaskCount();
  });

  li.appendChild(deleteButton);

  taskList.appendChild(li);

  updateTaskCount();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskName = taskInput.value.trim();

  if (taskName === "") {
    formMessage.textContent = "Please enter a job name.";
    return;
  }

  formMessage.textContent = "";

  const categoryName =
    categorySelect.options[categorySelect.selectedIndex].text;

  addTaskToPage(taskName, categoryName);

  taskInput.value = "";
});

async function loadSampleTasks() {
  loadMessage.textContent = "Loading…";

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=5"
    );

    if (!response.ok) {
      throw new Error("Server answered " + response.status);
    }

    const todos = await response.json();

    for (const todo of todos) {
      addTaskToPage(todo.title, "Clearing", todo.completed);
    }

    loadMessage.textContent = `Loaded ${todos.length} sample tasks.`;
  } catch (error) {
    loadMessage.textContent =
      "Sorry, we couldn't load the sample tasks. Please try again. " +
      error.message;
  }
}

loadSampleButton.addEventListener("click", () => {
  loadSampleTasks();
});

async function sendTask() {
  const task = {
    title: taskInput.value.trim() || "Test Trail Task",
    completed: false,
    userId: 1
  };

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(task)
      }
    );

    const result = await response.json();

    console.log("Status code:", response.status);
    console.log("Created task:", result);

    return result;
  } catch (error) {
    console.log("Could not send task:", error.message);
  }
}
