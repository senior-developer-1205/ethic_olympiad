'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('CasePermissions', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      userId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      hasJuniorCase: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      hasMiddleCase: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      hasSeniorCase: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      hasTertiaryCase: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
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
    await queryInterface.dropTable('CasePermissions');
  }
};