const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
dotenv.config();

const host = process.env.MYSQL_HOST || 'localhost';
const user = process.env.MYSQL_USER || 'root';
const pass = process.env.MYSQL_PASSWORD || '';
const db = process.env.MYSQL_DB || 'mini_social';

const sequelize = new Sequelize(db, user, pass, {
  host,
  dialect: 'mysql',
  logging: false,
});

module.exports = sequelize;
