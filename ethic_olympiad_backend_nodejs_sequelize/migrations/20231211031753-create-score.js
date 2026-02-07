'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Scores', {
      id: {
        type: Sequelize.UUID,
        primaryKey: true,
        allowNull: false
      },
      resultId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Results',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      teamId: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'Teams',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      name: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      honorable: {
        type: Sequelize.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
      clarity: {
        type: Sequelize.FLOAT,
        allowNull: true,
        defaultValue: 0,
      },
      centrality: {
        type: Sequelize.FLOAT,
        allowNull: true,
        defaultValue: 0,
      },
      thoughtfulness: {
        type: Sequelize.FLOAT,
        allowNull: true,
        defaultValue: 0,
      },
      response: {
        type: Sequelize.FLOAT,
        allowNull: true,
        defaultValue: 0,
      },
      judgeResponse: {
        type: Sequelize.FLOAT,
        allowNull: true,
        defaultValue: 0,
      },
      commentary: {
        type: Sequelize.FLOAT,
        allowNull: true,
        defaultValue: 0,
      },
      respectful: {
        type: Sequelize.FLOAT,
        allowNull: true,
        defaultValue: 0,
      },
      total: {
        type: Sequelize.FLOAT,
        allowNull: true,
        defaultValue: 0,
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
    await queryInterface.dropTable('Scores');
  }
};