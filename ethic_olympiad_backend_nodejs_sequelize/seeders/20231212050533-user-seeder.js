"use strict";

const hashPassword = require("../helpers/hashPassword");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "Users",
      [
        {
          id: "db1c31c8-c803-4215-9edc-d710d5aa5df5",
          name: "manager1",
          email: "manager1@gmail.com",
          password: hashPassword.hash("123456"),
          roleId: 1,
        },
        {
          id: "db1c31c8-c803-4215-9edc-d710d5aa5df6",
          name: "manager2",
          email: "manager2@gmail.com",
          password: hashPassword.hash("123456"),
          roleId: 1,
        },
        {
          id: "db1c31c8-c803-4215-9edc-d710d5aa5df7",
          name: "admin1",
          email: "admin1@gmail.com",
          password: hashPassword.hash("123456"),
          roleId: 2,
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Users", null, {});
  },
};
