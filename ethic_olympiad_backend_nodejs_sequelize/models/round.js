'use strict';
const { v4: uuidv4 } = require('uuid')
const { Model } = require('sequelize');
const { toLocaleString } = require('../helpers/datetime');
module.exports = (sequelize, DataTypes) => {
  class Round extends Model {
    static associate(models) {
      Round.belongsTo(models.Heat, { foreignKey: {name: 'heatId'}, onDelete: 'CASCADE' })
      Round.belongsTo(models.Case, { foreignKey: {name: 'caseId'}, onDelete: 'CASCADE' })

    }
  }
  Round.init({
    heatId: DataTypes.STRING,
    caseId: DataTypes.STRING,
    roundNumber: DataTypes.INTEGER,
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
    modelName: 'Round',
  });
  // Round.beforeCreate((round, _ ) => {
  //   return round.id = uuidv4();
  // });
  return Round;
};