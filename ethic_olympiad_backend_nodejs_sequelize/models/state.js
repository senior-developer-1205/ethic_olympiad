'use strict';
const { v4: uuidv4 } = require('uuid')
const { Model } = require('sequelize')
const { toLocaleString } = require('../helpers/datetime')
module.exports = (sequelize, DataTypes) => {
  class State extends Model {
    static associate(models) {
      State.belongsTo(models.Heat, { foreignKey: {name: 'heatId'} })
      State.belongsTo(models.Event, { foreignKey: {name: 'eventId'} })

    }
  }
  State.init({
    heatId: DataTypes.STRING,
    eventId: DataTypes.STRING,
    judgeName: DataTypes.STRING,
    activeHeat: DataTypes.INTEGER,
    activeRound: DataTypes.INTEGER,
    activeStage: DataTypes.INTEGER,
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
  }, {
    sequelize,
    modelName: 'State',
  });
  return State;
};