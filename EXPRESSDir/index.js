const express = require("express");
const app = express();
const port = 8080;

//Home route
app.get("/home", (req, res) => {
  res.send("hello, I am home");
});

//social root
app.get("/social", (req, res) => {
  res.send("you are connect social path");
});

//about route
app.get("/about", (req, res) => {
  res.send("you are connect about path");
});

//services route
app.get("/services", (req, res) => {
  res.send("you are connect services path");
});

//POST REQUEST
app.post("/home", (req, res) => {
  res.send("You send a POST request to root");
});

//Dynamic route
app.get("/:username/:id", (req, res) => {
  let { username, id } = req.params;

  let htmlStr = `<h1>welcome to the page of @${username}!</h1>
  <h2>User ID: ${id}</h2>`;

  res.send(htmlStr);
});

// // Catch-all route (keep last)
// app.get("/{*splat}", (req, res) => {
//   res.send("this path does not exits");
// });

//search route
app.get("/search", (req, res) => {
  let {q} = req.query;
  res.send(`search results for query: ${q}`);
});

// Server
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
