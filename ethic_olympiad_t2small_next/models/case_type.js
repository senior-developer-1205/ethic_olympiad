'use strict';
const { Model } = require('sequelize')
const { toLocaleString } = require('../helpers/datetime')
module.exports = (sequelize, DataTypes) => {
  class CaseType extends Model {
    static associate(models) {
      CaseType.hasMany(models.Case, { foreignKey: 'caseTypeId' })
    }
  }
  CaseType.init({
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
    modelName: 'CaseType',
  });
  return CaseType;
};