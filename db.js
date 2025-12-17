const { Sequelize } = require('sequelize');
const path = require('path');

// Create Sequelize instance with SQLite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, 'friends.db'),
  logging: false // Set to console.log if you want to see SQL queries
});

module.exports = sequelize;

