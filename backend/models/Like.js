const { DataTypes } = require('sequelize');
const sequelize = require('../../database/connection');
const User = require('./User');
const Post = require('./Post');

const Like = sequelize.define('Like', {
  userId: { type: DataTypes.INTEGER, allowNull: false },
  postId: { type: DataTypes.INTEGER, allowNull: false },
}, { timestamps: true });

User.belongsToMany(Post, { through: Like, as: 'LikedPosts', foreignKey: 'userId', otherKey: 'postId' });
Post.belongsToMany(User, { through: Like, as: 'Likers', foreignKey: 'postId', otherKey: 'userId' });

module.exports = Like;
