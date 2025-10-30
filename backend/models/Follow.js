const { DataTypes } = require('sequelize');
const sequelize = require('../../database/connection');
const User = require('./User');

const Follow = sequelize.define('Follow', {
  followerId: { type: DataTypes.INTEGER, allowNull: false },
  followingId: { type: DataTypes.INTEGER, allowNull: false },
}, { timestamps: true });

// Many-to-many via Follow
User.belongsToMany(User, { through: Follow, as: 'Followers', foreignKey: 'followingId', otherKey: 'followerId' });
User.belongsToMany(User, { through: Follow, as: 'Following', foreignKey: 'followerId', otherKey: 'followingId' });

module.exports = Follow;
