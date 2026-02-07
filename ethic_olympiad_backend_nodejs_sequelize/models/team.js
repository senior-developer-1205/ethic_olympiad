'use strict';
const { Model } = require('sequelize')
const { toLocaleString } = require('../helpers/datetime')
module.exports = (sequelize, DataTypes) => {
  class Team extends Model {
    static associate(models) {
      Team.belongsTo(models.Event, { foreignKey: {name: 'eventId'}, onDelete: 'CASCADE' })

      Team.hasMany(models.Score, { foreignKey: 'teamId' })
    }
  }
  Team.init({
    eventId: DataTypes.STRING,
    name: DataTypes.STRING,
    isActive: DataTypes.BOOLEAN,
    createdAt: {
        type: DataTypes.DATE,
        get: function () {
            if (this.getDataValue('createdAt')) {
                return toLocaleString(this.getDataValue('createdAt'))
            }
            return null
        },
    },
    updatedAt: {
        type: DataTypes.DATE,
        get: function () {
            if (this.getDataValue('updatedAt')) {
                return toLocaleString(this.getDataValue('updatedAt'))
            }
            return null
        },
    },
    deletedAt: {
        type: DataTypes.DATE,
        get: function () {
            if (this.getDataValue('deletedAt')) {
                return toLocaleString(this.getDataValue('deletedAt'))
            }
            return null
        },
    },
  }, {
    sequelize,
    modelName: 'Team',
  });
  return Team;
};