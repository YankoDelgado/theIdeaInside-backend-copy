'use strict';
const GamificationModel = require('../../models/gamification/gamificationModel.js');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('gamification', GamificationModel.GamificationSchema, {
      ifNotExists: true
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('gamification');
  }
};
