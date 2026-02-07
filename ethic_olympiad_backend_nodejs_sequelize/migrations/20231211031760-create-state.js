'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('States', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      heatId: {
        type: Sequelize.STRING,
        nullable: true,
      },
      eventId: {
        type: Sequelize.STRING,
        nullable: true,
      },
      judgeName: {
        type: Sequelize.STRING,
        nullable: true,
      },
      activeHeat: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      activeRound: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      activeStage: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      createdAt: {
          allowNull: false,
          type: Sequelize.DATE,
          defaultValue: Sequelize.fn('NOW'),
      },
      updatedAt: {
          allowNull: false,
          type: Sequelize.DATE,
          defaultValue: Sequelize.fn('NOW'),
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('States');
  }
};