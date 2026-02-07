'use strict';
const { v4: uuidv4 } = require('uuid')
const { Model, UUID } = require('sequelize');
const { toLocaleString } = require('../helpers/datetime');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      User.hasOne(models.CasePermission, { foreignKey: 'userId' })

      User.belongsTo(models.Role, { foreignKey: {name: 'roleId'}, onDelete: 'CASCADE' })

      User.hasMany(models.Template, { foreignKey: 'userId' })
      User.hasMany(models.Case, { foreignKey: 'creatorId' })
      User.hasMany(models.Invitation, { foreignKey: 'creatorId' })
    }
  }
  User.init({
    roleId: DataTypes.INTEGER,
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING,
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
    modelName: 'User',
  });
  User.beforeCreate((user, _ ) => {
    return user.id = uuidv4();
  });

  return User;
};