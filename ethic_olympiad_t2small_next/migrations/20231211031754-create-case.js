'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Cases', {
      id: {
        type: Sequelize.UUID,
        primaryKey: true,
        allowNull: false
      },
      levelId: {
        type: Sequelize.INTEGER
      },
      caseTypeId: {
        type: Sequelize.INTEGER
      },
      creatorId: {
        type: Sequelize.STRING
      },
      name: {
        type: Sequelize.STRING
      },
      question: {
        type: Sequelize.STRING
      },
      videoUrl: {
        type: Sequelize.STRING
      },
      caseBody: {
        type: Sequelize.TEXT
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
          type: Sequelize.DATE,
          defaultValue: null,
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Cases');
  }
};