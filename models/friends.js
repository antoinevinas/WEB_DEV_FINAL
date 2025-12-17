const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Friend = sequelize.define('Friend', {
  username: {
    type: DataTypes.STRING,
    primaryKey: true,
    allowNull: false
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  },
  firstName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  lastName: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: 'friends',
  timestamps: true
});

module.exports = Friend;

