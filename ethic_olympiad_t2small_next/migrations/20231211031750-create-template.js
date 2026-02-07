'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Templates', {
      id: {
        type: Sequelize.UUID,
        primaryKey: true,
        allowNull: false
      },
      levelId: {
        type: Sequelize.INTEGER
      },
      userId: {
        type: Sequelize.STRING
      },
      name: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      firstDiscussionTime: {
        type: Sequelize.INTEGER,
        allowNull: true,
        defaultValue: 3,
      },
      presentationTime: {
        type: Sequelize.INTEGER,
        allowNull: true,
        defaultValue: 5,
      },
      secondDiscussionTime: {
        type: Sequelize.INTEGER,
        allowNull: true,
        defaultValue: 1,
      },
      commentaryTime: {
        type: Sequelize.INTEGER,
        allowNull: true,
        defaultValue: 3,
      },
      thirdDiscussionTime: {
        type: Sequelize.INTEGER,
        allowNull: true,
        defaultValue: 1,
      },
      responseTime: {
        type: Sequelize.INTEGER,
        allowNull: true,
        defaultValue: 3,
      },
      judgeQATime: {
        type: Sequelize.INTEGER,
        allowNull: true,
        defaultValue:7,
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
    await queryInterface.dropTable('Templates');
  }
};