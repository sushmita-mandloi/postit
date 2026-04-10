const router = require('express').Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get user profile
router.get('/:id', async (req, res) => {
  const user = await User.findById(req.params.id).select('-password').populate('followers following', 'username avatar');
  res.json(user);
});

// Follow / Unfollow
router.put('/:id/follow', auth, async (req, res) => {
  const targetUser = await User.findById(req.params.id);
  const currentUser = await User.findById(req.user.id);

  const isFollowing = targetUser.followers.includes(req.user.id);
  if (isFollowing) {
    targetUser.followers.pull(req.user.id);
    currentUser.following.pull(req.params.id);
  } else {
    targetUser.followers.push(req.user.id);
    currentUser.following.push(req.params.id);
  }
  await targetUser.save();
  await currentUser.save();
  res.json({ message: isFollowing ? 'Unfollowed' : 'Followed' });
});

module.exports = router;