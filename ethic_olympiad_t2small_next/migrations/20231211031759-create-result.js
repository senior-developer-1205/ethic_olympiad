'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Results', {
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
      winner: {
        type: Sequelize.STRING,
        nullable: true,
      },
      judgeName: {
        type: Sequelize.STRING,
        nullable: true,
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
      deletedAt: {
          allowNull: true,
          type: Sequelize.DATE,
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Results');
  }
};