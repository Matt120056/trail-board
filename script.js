
const form = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const categorySelect = document.querySelector("#category-select");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const formMessage = document.querySelector("#form-message");

console.log("Trail Board loaded. Form found?", form !== null);

function updateTaskCount() {
  const totalTasks = document.querySelectorAll("#task-list li").length;
  const completedTasks = document.querySelectorAll("#task-list li.done").length;

  taskCount.textContent = `${completedTasks} of ${totalTasks} done`;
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

  taskInput.value = "";

  updateTaskCount();
});
