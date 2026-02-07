"use strict";

const { JUNIOR, MIDDLE, SENIOR, TERTIARY } = require("../constants/level");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "Levels",
      [
        {
          id: 1,
          name: JUNIOR,
        },
        {
          id: 2,
          name: MIDDLE,
        },
        {
          id: 3,
          name: SENIOR,
        },
        {
          id: 4,
          name: TERTIARY,
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Levels", null, {});
  },
};
