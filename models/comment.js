const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
    text: String,
    author: String,
    post: { type: mongoose.Schema.Types.ObjectId, ref: "Post" },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Comment", commentSchema);
