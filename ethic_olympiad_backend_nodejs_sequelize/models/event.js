"use strict";
const { v4: uuidv4 } = require("uuid");
const { Model } = require("sequelize");
const { toLocaleString } = require("../helpers/datetime");
module.exports = (sequelize, DataTypes) => {
  class Event extends Model {
    static associate(models) {
      Event.belongsTo(models.Template, {
        foreignKey: { name: "templateId" },
        onDelete: "CASCADE",
      });

      Event.hasMany(models.Team, { foreignKey: "eventId" });
      Event.hasMany(models.Result, { foreignKey: "eventId" });
      Event.hasMany(models.State, { foreignKey: "eventId" });
    }
  }
  Event.init(
    {
      templateId: DataTypes.STRING,
      name: DataTypes.STRING,
      password: DataTypes.STRING,
      hasStarted: DataTypes.BOOLEAN,
      expirationTime: DataTypes.DATE,
      createdAt: {
        type: DataTypes.DATE,
        get: function () {
          if (this.getDataValue("createdAt")) {
            return toLocaleString(this.getDataValue("createdAt"));
          }
          return null;
        },
      },
      updatedAt: {
        type: DataTypes.DATE,
        get: function () {
          if (this.getDataValue("updatedAt")) {
            return toLocaleString(this.getDataValue("updatedAt"));
          }
          return null;
        },
      },
    },
    {
      sequelize,
      modelName: "Event",
    }
  );

  Event.beforeCreate((event, _) => {
    return (event.id = uuidv4());
  });
  return Event;
};
