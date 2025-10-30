const Post = require('../models/Post');
const User = require('../models/User');
const Comment = require('../models/Comment');
const Follow = require('../models/Follow');
const Like = require('../models/Like');
const { Op } = require('sequelize');

exports.createPost = async (req, res) => {
  const user = await User.findByPk(req.userId);
  if(!user) return res.status(404).json({ message: 'User not found' });
  const post = await Post.create({ authorId: user.id, text: req.body.text || '', image: req.file ? ('/public/uploads/' + req.file.filename) : '' });
  res.json({ post });
};

exports.editPost = async (req, res) => {
  const post = await Post.findByPk(req.params.id);
  if(!post) return res.status(404).json({ message: 'Post not found' });
  if(post.authorId !== req.userId) return res.status(403).json({ message: 'Not allowed' });
  if(req.body.text) post.text = req.body.text;
  if(req.file) post.image = '/public/uploads/' + req.file.filename;
  await post.save();
  res.json({ post });
};

exports.deletePost = async (req, res) => {
  const post = await Post.findByPk(req.params.id);
  if(!post) return res.status(404).json({ message: 'Post not found' });
  if(post.authorId !== req.userId) return res.status(403).json({ message: 'Not allowed' });
  await post.destroy();
  res.json({ message: 'Deleted' });
};

exports.likePost = async (req, res) => {
  const postId = parseInt(req.params.id);
  const userId = req.userId;
  const existing = await Like.findOne({ where: { userId, postId } });
  if(existing) return res.json({ message: 'Already liked' });
  await Like.create({ userId, postId });
  res.json({ message: 'Liked' });
};

exports.unlikePost = async (req, res) => {
  const postId = parseInt(req.params.id);
  const userId = req.userId;
  await Like.destroy({ where: { userId, postId } });
  res.json({ message: 'Unliked' });
};

exports.commentPost = async (req, res) => {
  const post = await Post.findByPk(req.params.id);
  if(!post) return res.status(404).json({ message: 'Post not found' });
  const comment = await Comment.create({ text: req.body.text, authorId: req.userId, postId: post.id });
  res.json({ message: 'Comment added', comment });
};

exports.feed = async (req, res) => {
  const me = await User.findByPk(req.userId);
  // get following ids
  const follows = await Follow.findAll({ where: { followerId: me.id } });
  const followingIds = follows.map(f => f.followingId);
  const users = [me.id, ...followingIds];
  const posts = await Post.findAll({
    where: { authorId: { [Op.in]: users } },
    order: [['createdAt', 'DESC']],
    include: [{ model: User, as: 'author', attributes: ['id','username','avatar'] }]
  });
  // include likes count and comments count
  const postsWithCounts = await Promise.all(posts.map(async p => {
    const likes = await Like.count({ where: { postId: p.id } });
    const comments = await Comment.count({ where: { postId: p.id } });
    return { ...p.toJSON(), likesCount: likes, commentsCount: comments };
  }));
  res.json({ posts: postsWithCounts });
};

exports.getPost = async (req, res) => {
  const post = await Post.findByPk(req.params.id, { include: [{ model: User, as: 'author', attributes: ['id','username','avatar'] }] });
  if(!post) return res.status(404).json({ message: 'Post not found' });
  const comments = await Comment.findAll({ where: { postId: post.id }, include: [{ model: User, as: 'author', attributes: ['id','username','avatar'] }] });
  res.json({ post: { ...post.toJSON(), comments } });
};

exports.myPosts = async (req, res) => {
  const user = await User.findOne({ where: { username: req.params.username } });
  if(!user) return res.status(404).json({ message: 'User not found' });
  const posts = await Post.findAll({ where: { authorId: user.id }, order: [['createdAt','DESC']], include: [{ model: User, as: 'author', attributes: ['id','username','avatar'] }] });
  res.json({ posts });
};
