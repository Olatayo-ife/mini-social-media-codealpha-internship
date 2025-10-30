const User = require('../models/User');
const Follow = require('../models/Follow');

exports.getProfile = async (req, res) => {
  const { username } = req.params;
  const user = await User.findOne({ where: { username } });
  if(!user) return res.status(404).json({ message: 'User not found' });
  const followers = await Follow.count({ where: { followingId: user.id } });
  const following = await Follow.count({ where: { followerId: user.id } });
  res.json({ user: { id: user.id, username: user.username, bio: user.bio, avatar: user.avatar, followers, following } });
};

exports.updateProfile = async (req, res) => {
  const user = await User.findByPk(req.userId);
  if(!user) return res.status(404).json({ message: 'User not found' });
  if(req.body.bio) user.bio = req.body.bio;
  if(req.file) user.avatar = '/public/uploads/' + req.file.filename;
  await user.save();
  res.json({ user: { id: user.id, username: user.username, bio: user.bio, avatar: user.avatar } });
};

exports.followUser = async (req, res) => {
  const meId = req.userId;
  const otherId = parseInt(req.params.id);
  if(meId === otherId) return res.status(400).json({ message: 'Cannot follow yourself' });
  const other = await User.findByPk(otherId);
  if(!other) return res.status(404).json({ message: 'User not found' });
  const existing = await Follow.findOne({ where: { followerId: meId, followingId: otherId } });
  if(existing) return res.json({ message: 'Already following' });
  await Follow.create({ followerId: meId, followingId: otherId });
  res.json({ message: 'Followed' });
};

exports.unfollowUser = async (req, res) => {
  const meId = req.userId;
  const otherId = parseInt(req.params.id);
  await Follow.destroy({ where: { followerId: meId, followingId: otherId } });
  res.json({ message: 'Unfollowed' });
};

exports.searchUsers = async (req, res) => {
  const q = req.query.q || '';
  const users = await User.findAll({ where: { username: { [require('sequelize').Op.like]: `%${q}%` } }, attributes: ['id','username','avatar','bio'], limit: 20 });
  res.json({ users });
};
