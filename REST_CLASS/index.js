const express = require("express");
const app = express();
const port = 8080;
const path = require("path");

//CREATE A NEW ID
const { v4: uuid4 } = require("uuid");
//uuid4(); // ⇨ 'b18794e8-5d0d-417c-b361-ba38e78411b4'
//TEST
console.log(uuid4());

app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
  {
    id: uuid4(),
    username: "Chandan",
    content: "I love coding!",
  },
  {
    id: uuid4(),
    username: "Adam",
    content: "I love you!",
  },
  {
    id: uuid4(),
    username: "work",
    content: "hard work is imp!",
  },
];

app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

//POST ROUTE
app.post("/posts", (req, res) => {
  let { username, content } = req.body;
  let id = uuid4();
  posts.push({ id, username, content });
  res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);
  console.log(post);
  res.render("show.ejs", { post });
});

//PATCH ROUTE
app.patch("/posts/id", (req, res) => {
  let ( id ) = req.params;
  console.log(id);
  res.send("patch request working");
});

app.listen(port, () => {
  console.log("listening to port : 8080");
});
