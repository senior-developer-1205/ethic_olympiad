'use strict';
const { v4: uuidv4 } = require('uuid')
const { Model } = require('sequelize')
const { toLocaleString } = require('../helpers/datetime')
module.exports = (sequelize, DataTypes) => {
  class Case extends Model {
    static associate(models) {
      Case.belongsTo(models.Level, { foreignKey: {name: 'levelId'}, onDelete: 'CASCADE' })
      Case.belongsTo(models.CaseType, { foreignKey: {name: 'caseTypeId' }, onDelete: 'CASCADE' })
      Case.belongsTo(models.User, { foreignKey: {name: 'creatorId'}, onDelete: 'CASCADE' })

      Case.hasMany(models.Round, { foreignKey: 'caseId' })
    }
  }
  Case.init({
    levelId: DataTypes.INTEGER,
    caseTypeId: DataTypes.INTEGER,
    creatorId: DataTypes.STRING,
    name: DataTypes.STRING,
    question: DataTypes.STRING,
    videoUrl: DataTypes.STRING,
    caseBody: DataTypes.TEXT,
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
    modelName: 'Case',
  });

  Case.beforeCreate((_case, _ ) => {
    return _case.id = uuidv4();
  });
  return Case;
};