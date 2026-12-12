
const fs = require("fs");

const tasks = [
  {
    id: 1,
    title: "Clear fallen white pine",
    completed: false
  },
  {
    id: 2,
    title: "Repair the wooden trail bridge",
    completed: true
  }
];

fs.writeFileSync("tasks-backup.json", JSON.stringify(tasks, null, 2));

const fileText = fs.readFileSync("tasks-backup.json", "utf8");

const savedTasks = JSON.parse(fileText);

console.log("Number of tasks:", savedTasks.length);
console.log("First task:", savedTasks[0].title);
