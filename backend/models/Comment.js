const { DataTypes } = require('sequelize');
const sequelize = require('../../database/connection');
const User = require('./User');
const Post = require('./Post');

const Comment = sequelize.define('Comment', {
  text: { type: DataTypes.STRING, allowNull: false },
}, { timestamps: true });

User.hasMany(Comment, { foreignKey: 'authorId', onDelete: 'CASCADE' });
Comment.belongsTo(User, { foreignKey: 'authorId', as: 'author' });

Post.hasMany(Comment, { foreignKey: 'postId', onDelete: 'CASCADE' });
Comment.belongsTo(Post, { foreignKey: 'postId' });

module.exports = Comment;
