const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'secret123';

exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if(!username || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    // check existing
    const { Op } = require('sequelize');
    const exists = await User.findOne({ where: { [Op.or]: [{ email }, { username }] } });
    if(exists) return res.status(400).json({ message: 'User exists' });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, password: hash });
    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ user: { id: user.id, username: user.username, email: user.email, bio: user.bio, avatar: user.avatar }, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  try {
    const { emailOrUsername, password } = req.body;
    if(!emailOrUsername || !password) return res.status(400).json({ message: 'Missing fields' });
    const { Op } = require('sequelize');
    const user = await User.findOne({ where: { [Op.or]: [{ email: emailOrUsername }, { username: emailOrUsername }] } });
    if(!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.password);
    if(!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ user: { id: user.id, username: user.username, email: user.email, bio: user.bio, avatar: user.avatar }, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.me = async (req, res) => {
  const user = await User.findByPk(req.userId, { attributes: { exclude: ['password'] } });
  if(!user) return res.status(404).json({ message: 'User not found' });
  const Follow = require('../models/Follow');
  const followers = await Follow.count({ where: { followingId: user.id } });
  const following = await Follow.count({ where: { followerId: user.id } });
  res.json({ user: { id: user.id, username: user.username, email: user.email, bio: user.bio, avatar: user.avatar, followers, following } });
};
