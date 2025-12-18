const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');

const Point = sequelize.define('Point', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id',
    },
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  activity_type: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  },
  points: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
  },
}, {
  tableName: 'points',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
});

Point.belongsTo(User, { foreignKey: 'user_id' });

module.exports = Point;
