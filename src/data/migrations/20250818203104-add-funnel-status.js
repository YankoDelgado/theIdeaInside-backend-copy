'use strict';

const FunnelStatusModel = require('../../models/funnel/funnelStatusModel.js');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('funnelStatus', FunnelStatusModel.StatusSchema, {
      ifNotExists: true
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('funnelStatus');
  }
};
