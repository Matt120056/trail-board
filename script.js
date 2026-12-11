
const form = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const categorySelect = document.querySelector("#category-select");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const formMessage = document.querySelector("#form-message");

console.log("Trail Board loaded. Form found?", form !== null);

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
  li.textContent = `${taskName} (${categoryName})`;

  taskList.appendChild(li);

  taskInput.value = "";

});
