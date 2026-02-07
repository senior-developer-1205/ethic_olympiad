'use strict';
const { v4: uuidv4 } = require('uuid')
const { Model } = require('sequelize');
const { toLocaleString } = require('../helpers/datetime');
module.exports = (sequelize, DataTypes) => {
  class Template extends Model {
    static associate(models) {
      Template.belongsTo(models.User, { foreignKey: {name: 'userId'}, onDelete: 'CASCADE'})
      Template.belongsTo(models.Level, { foreignKey: {name: 'levelId'}, onDelete: 'CASCADE'})

      Template.hasMany(models.Event, { foreignKey: 'templateId' })
      Template.hasMany(models.Heat, { foreignKey: 'templateId' })
    }
  }
  Template.init({
    levelId: DataTypes.INTEGER,
    userId: DataTypes.STRING,
    name: DataTypes.STRING,

    firstDiscussionTime: DataTypes.INTEGER,
    presentationTime: DataTypes.INTEGER,
    secondDiscussionTime: DataTypes.INTEGER,
    commentaryTime: DataTypes.INTEGER,
    thirdDiscussionTime: DataTypes.INTEGER,
    responseTime: DataTypes.INTEGER,
    judgeQATime: DataTypes.INTEGER,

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
    modelName: 'Template',
  });
  Template.beforeCreate((template, _ ) => {
    return template.id = uuidv4();
  });
  return Template;
};