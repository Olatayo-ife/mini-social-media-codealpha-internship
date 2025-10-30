const { DataTypes } = require('sequelize');
const sequelize = require('../../database/connection');
const User = require('./User');

const Post = sequelize.define('Post', {
  text: { type: DataTypes.TEXT, allowNull: false },
  image: { type: DataTypes.STRING, defaultValue: '' },
}, { timestamps: true });

// Associations
User.hasMany(Post, { foreignKey: 'authorId', onDelete: 'CASCADE' });
Post.belongsTo(User, { foreignKey: 'authorId', as: 'author' });

module.exports = Post;
