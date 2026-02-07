"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "CasePermissions",
      [
        {
          userId: "db1c31c8-c803-4215-9edc-d710d5aa5df5",
          hasJuniorCase: false,
          hasMiddleCase: false,
          hasSeniorCase: false,
          hasTertiaryCase: false,
        },
        {
          userId: "db1c31c8-c803-4215-9edc-d710d5aa5df6",
          hasJuniorCase: true,
          hasMiddleCase: true,
          hasSeniorCase: false,
          hasTertiaryCase: false,
        },
        {
          userId: "db1c31c8-c803-4215-9edc-d710d5aa5df7",
          hasJuniorCase: true,
          hasMiddleCase: true,
          hasSeniorCase: true,
          hasTertiaryCase: true,
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("CasePermissions", null, {});
  },
};
