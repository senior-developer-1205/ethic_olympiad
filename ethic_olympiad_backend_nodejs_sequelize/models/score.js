'use strict';
const { v4: uuidv4 } = require('uuid')
const { Model } = require('sequelize')
const { toLocaleString } = require('../helpers/datetime')
module.exports = (sequelize, DataTypes) => {
  class Score extends Model {
    static associate(models) {
      Score.belongsTo(models.Result, { foreignKey: {name: 'resultId'}, onDelete: 'CASCADE' })
      Score.belongsTo(models.Team, { foreignKey: {name: 'teamId'}, onDelete: 'CASCADE' })
    }
  }
  Score.init({
    resultId: DataTypes.INTEGER,
    teamId: DataTypes.INTEGER,
    name: DataTypes.STRING, 
    honorable: DataTypes.BOOLEAN,
    clarity: DataTypes.FLOAT,
    centrality: DataTypes.FLOAT,
    response: DataTypes.FLOAT,
    thoughtfulness: DataTypes.FLOAT,
    judgeResponse: DataTypes.FLOAT,
    commentary: DataTypes.FLOAT,
    respectful: DataTypes.FLOAT,
    total: DataTypes.FLOAT,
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
    modelName: 'Score',
  });
  Score.beforeCreate((score, _ ) => {
    return score.id = uuidv4();
  });
  return Score;
};