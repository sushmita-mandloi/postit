const router = require('express').Router();
const Post = require('../models/Post');
const auth = require('../middleware/auth');

// Get all posts
router.get('/', async (req, res) => {
  const posts = await Post.find().populate('user', 'username avatar').sort('-createdAt');
  res.json(posts);
});

// Create post
router.post('/', auth, async (req, res) => {
  try {
    const post = await Post.create({ ...req.body, user: req.user.id });
    res.json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Like / Unlike
router.put('/:id/like', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  const liked = post.likes.includes(req.user.id);
  if (liked) post.likes.pull(req.user.id);
  else post.likes.push(req.user.id);
  await post.save();
  res.json(post);
});

// Comment
router.post('/:id/comment', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  post.comments.push({ user: req.user.id, text: req.body.text });
  await post.save();
  res.json(post);
});

module.exports = router;