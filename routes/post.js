import express from "express";

const router = express.Router();

let posts = [
  { id: 1, title: "post 1" },
  { id: 2, title: "post 2" },
  { id: 3, title: "post 3" },
  { id: 4, title: "post 4" },
];

router.get("/", (req, res) => {
  const limit = parseInt(req.query.limit);
  if (!isNaN(limit) && limit > 0) {
    res.status(200).json(posts.slice(0, limit));
  } else {
    res.status(200).json(posts);
  }
});
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);
  if (!post) {
    res
      .status(404)
      .json({ message: `The post with the id of ${id} was not found` });
  } else {
    res.status(200).json(post);
  }
});

router.post("/", (req, res) => {
  const newPost = {
    id: posts.length + 1,
    title: req.body.title,
  };

  if (!newPost.title) {
    res.status(400).json({ message: "Please add a title" });
  } else {
    posts.push(newPost);
    res.status(201).json(posts);
  }
});

router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);
  if (!post) {
    res.status(404).json({ message: `Post with id ${id} does not exist` });
  } else {
    post.title = req.body.title;
    res.status(200).json(posts);
  }
});

router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);
  if (!post) {
    res.status(404).json({ message: `Post with id ${id} does not exist` });
  } else {
    posts = posts.filter((post) => post.id !== id);
    res.status(200).json(posts);
  }
});
export default router;
