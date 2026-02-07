'use strict';
const { v4: uuidv4 } = require('uuid')
const { Model } = require('sequelize');
const { toLocaleString } = require('../helpers/datetime');
module.exports = (sequelize, DataTypes) => {
  class Invitation extends Model {
    static associate(models) {
      Invitation.belongsTo(models.User, { foreignKey: { name: 'creatorId' }, onDelete: 'CASCADE' })
    }
  }
  Invitation.init({
    creatorId: DataTypes.STRING,
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING,
    inviteUrl: DataTypes.STRING,
    isExpired: DataTypes.BOOLEAN,
    expirationTime: DataTypes.DATE,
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
    modelName: 'Invitation',
  });

  Invitation.beforeCreate((invitation, _ ) => {
    return invitation.id = uuidv4();
  });
  return Invitation;
};