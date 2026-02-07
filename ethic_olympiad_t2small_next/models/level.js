'use strict';
const { Model } = require('sequelize')
const { toLocaleString } = require('../helpers/datetime')
module.exports = (sequelize, DataTypes) => {
  class Level extends Model {
    static associate(models) {
      Level.hasMany(models.Template, { foreignKey: 'levelId' })
      Level.hasMany(models.Case, { foreignKey: 'levelId' })
    }
  }
  Level.init({
    name: DataTypes.STRING,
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
    modelName: 'Level',
  });
  return Level;
};