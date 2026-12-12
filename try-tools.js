
const { makeTask, countDone, countByCategory } = require("./lib/trailTools");

const tasks = [
  makeTask(1, "Clear fallen white pine", 1),
  makeTask(2, "Repair the wooden trail bridge", 2),
  makeTask(3, "Paint the trailhead gate", 1),
  makeTask(4, "Replace safety signs", 3)
];

tasks[0].completed = true;
tasks[1].completed = true;

console.log("Example task:", tasks[0]);
console.log("Done:", countDone(tasks));
console.log("Clearing tasks:", countByCategory(tasks, 1));
