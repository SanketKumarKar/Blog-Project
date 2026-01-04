import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

// In-memory storage for blog posts
let posts = [];
let nextId = 1;

// Middleware
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// GET home page - view all posts
app.get("/", (req, res) => {
  res.render("index", { posts: posts });
});

// GET create post page
app.get("/create", (req, res) => {
  res.render("create");
});

// POST create new post
app.post("/create", (req, res) => {
  const newPost = {
    id: nextId++,
    title: req.body.title,
    content: req.body.content,
    author: req.body.author || "Anonymous",
    date: new Date().toLocaleDateString()
  };
  posts.push(newPost);
  res.redirect("/");
});

// GET edit post page
app.get("/edit/:id", (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (post) {
    res.render("edit", { post: post });
  } else {
    res.redirect("/");
  }
});

// POST update post
app.post("/edit/:id", (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (post) {
    post.title = req.body.title;
    post.content = req.body.content;
    post.author = req.body.author;
  }
  res.redirect("/");
});

// POST delete post
app.post("/delete/:id", (req, res) => {
  posts = posts.filter(p => p.id !== parseInt(req.params.id));
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Blog server running on http://localhost:${port}`);
});
