'use strict';
const { v4: uuidv4 } = require('uuid')
const { Model } = require('sequelize')
const { toLocaleString } = require('../helpers/datetime')
module.exports = (sequelize, DataTypes) => {
  class Result extends Model {
    static associate(models) {
      Result.belongsTo(models.Heat, { foreignKey: {name: 'heatId'}})
      Result.belongsTo(models.Event, { foreignKey: { name: 'eventId'}})

      Result.hasMany(models.Score, { foreignKey: 'resultId' })
    }
  }
  Result.init({
    heatId: DataTypes.STRING,
    eventId: DataTypes.STRING,
    judgeName: DataTypes.STRING,
    winner: DataTypes.STRING,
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
    modelName: 'Result',
  });
  return Result;
};