'use strict';
const { Model } = require('sequelize');
const { toLocaleString } = require('../helpers/datetime');
module.exports = (sequelize, DataTypes) => {
  class CasePermission extends Model {
    static associate(models) {
      CasePermission.belongsTo(models.User, { foreignKey: { name: 'userId'}, onDelete: 'CASCADE' })

    }
  }
  CasePermission.init({
    userId: DataTypes.STRING,
    hasJuniorCase: DataTypes.BOOLEAN,
    hasMiddleCase: DataTypes.BOOLEAN,
    hasSeniorCase: DataTypes.BOOLEAN,
    hasTertiaryCase: DataTypes.BOOLEAN,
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
    modelName: 'CasePermission',
  });
  return CasePermission;
};