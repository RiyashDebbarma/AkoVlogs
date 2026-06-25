const Post = require('../models/Post');
const Comment = require('../models/Comment');

// GET all posts
exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('author', 'username')
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET single post with comments
exports.getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('author', 'username');
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const comments = await Comment.find({ post: req.params.id })
      .populate('author', 'username')
      .sort({ createdAt: 1 });

    res.json({ ...post.toObject(), comments });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE post
exports.createPost = async (req, res) => {
  try {
    const { title, content } = req.body;
    const post = await Post.create({
      title,
      content,
      author: req.user.userId
    });
    await post.populate('author', 'username');
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE post
exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    // Only the author can edit
    if (post.author.toString() !== req.user.userId)
      return res.status(403).json({ error: 'Not authorized' });

    const { title, content } = req.body;
    post.title = title || post.title;
    post.content = content || post.content;
    await post.save();

    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE post
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    // Only the author can delete
    if (post.author.toString() !== req.user.userId)
      return res.status(403).json({ error: 'Not authorized' });

    await post.deleteOne();
    // Delete all comments on this post too
    await Comment.deleteMany({ post: req.params.id });

    res.json({ message: 'Post deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ADD comment
exports.addComment = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    const comment = await Comment.create({
      content: req.body.content,
      author: req.user.userId,
      post: req.params.id
    });
    await comment.populate('author', 'username');

    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};