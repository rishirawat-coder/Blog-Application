const express = require('express');
const app = express();
const cors = require('cors');
const mongoose = require('mongoose');

const Post = require('./models/Post');
const Comment = require("./models/comment");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://localhost:27017/blogApp")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


app.post('/posts', async (req, res) => {
    let post = await Post.create(req.body);
    res.json(post);
});

app.get('/posts', async (req, res) => {
    let posts = await Post.find({});
    res.json(posts);
});

app.get('/posts/:id', async (req, res) => {
    let post = await Post.findById(req.params.id);
    res.json(post);
});

app.put('/posts/:id', async (req, res) => {
    let post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(post);
});

app.delete('/posts/:id', async (req, res) => {
    let post = await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Post deleted", post });
});


app.post('/posts/:id/comments', async (req, res) => {
    const { text, author } = req.body;
    const post = await Post.findById(req.params.id);
    console.log(post, "checking post");
    const comment = await Comment.create({
        text,
        author,
        post: post._id,
    });

    post.comments.push(comment._id);
    await post.save();

    res.json(comment);
});

app.get('/posts/:id/comments', async (req, res) => {
    let comments = await Comment.find({ post: req.params.id });
    res.json(comments);
});

app.listen(3000, () => console.log("Server running on 3000"));

