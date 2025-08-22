'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const tableDefinition = await queryInterface.describeTable('funnelStage');

    if (!tableDefinition['approval_recommendation']) {
      await queryInterface.addColumn('funnelStage', 'approval_recommendation', {
        type: Sequelize.TEXT,
        allowNull: true
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const tableDefinition = await queryInterface.describeTable('funnelStage');

    if (tableDefinition['approval_recommendation']) {
      await queryInterface.removeColumn('funnel', 'approval_recommendation');
    }
  }
};
