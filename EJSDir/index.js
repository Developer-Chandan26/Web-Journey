const express = require("express");
const app = express();

const port = 8080;

app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("home.ejs");
});

//for loop
app.get("/ig/:username", (req, res) => {
  const followers = ["adam", "bob", "sandy", "steve"];
  let { username } = req.params;
  res.render("instagram.ejs", { username, followers });
});

app.get("/hello", (req, res) => {
  res.render("home.ejs");
});

//Conditional statement
app.get("/rolldice", (req, res) => {
  let diceVal = Math.floor(Math.random() * 6) + 1;

  res.render("rolldice.ejs", { diceVal });
});

app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
