'use strict';
const { v4: uuidv4 } = require('uuid')
const { Model } = require('sequelize');
const { toLocaleString } = require('../helpers/datetime');
module.exports = (sequelize, DataTypes) => {
  class Heat extends Model {
    static associate(models) {

      Heat.belongsTo(models.Template, { foreignKey: {name: 'templateId'}, onDelete: 'CASCADE' })

      Heat.hasMany(models.Round, { foreignKey: 'heatId' })
      Heat.hasMany(models.Result, { foreignKey: 'heatId' })
    }
  }
  Heat.init({
    templateId: DataTypes.STRING,
    heatNumber: DataTypes.INTEGER,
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
    modelName: 'Heat',
  });

  Heat.beforeCreate((heat, _ ) => {
    return heat.id = uuidv4();
  });
  return Heat;
};