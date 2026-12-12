
const form = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const categorySelect = document.querySelector("#category-select");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const formMessage = document.querySelector("#form-message");
const loadMessage = document.querySelector("#load-message");
const loadButton = document.querySelector("#load-samples");

console.log("Trail Board loaded. Form found?", form !== null);

function updateTaskCount() {
  const totalTasks = document.querySelectorAll("#task-list li").length;
  const completedTasks = document.querySelectorAll("#task-list li.done").length;

  taskCount.textContent = `${completedTasks} of ${totalTasks} done`;
}

function addTaskToPage(taskName, categoryName) {
  const li = document.createElement("li");
  li.className = "card";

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
  try {
    loadMessage.textContent = "Loading sample tasks...";

    const response = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=5"
    );

    if (!response.ok) {
      throw new Error("Server answered " + response.status);
    }

    const todos = await response.json();

    todos.forEach((todo) => {
      addTaskToPage(todo.title, "Sample");
    });

    loadMessage.textContent = "Sample tasks loaded successfully.";
  } catch (error) {
    loadMessage.textContent = "Could not load tasks: " + error.message;
  }
}

if (loadButton) {
  loadButton.addEventListener("click", loadSampleTasks);
}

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
