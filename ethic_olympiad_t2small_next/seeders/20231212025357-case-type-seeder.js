"use strict";

const { VIDEO_CASE, TEXT_CASE } = require("../constants/caseType");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "CaseTypes",
      [
        {
          id: 1,
          name: VIDEO_CASE,
        },
        {
          id: 2,
          name: TEXT_CASE,
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("CaseTypes", null, {});
  },
};
