
const express = require("express");

const app = express();
const PORT = 3000;

app.get("/hello", function (req, res) {
  res.send("Trail Board server is alive and well.");
});

app.get("/about", function (req, res) {
  res.send("Welcome to WolfRidge Trail, created by Matt Pheaton.");
});

app.listen(PORT, function () {
  console.log("Trail Board listening on http://localhost:" + PORT);
});
