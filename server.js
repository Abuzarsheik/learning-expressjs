import express from "express";
import path from "path";
import posts from "./routes/post.js";

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

const port = process.env.PORT || 8000;

app.use("/api/posts", posts);

app.listen(port, () => {
  console.log(`The Server Is Running on ${port}`);
});
