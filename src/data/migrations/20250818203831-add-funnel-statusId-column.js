'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const tableDefinition = await queryInterface.describeTable('funnel');

    if (!tableDefinition['status_id']) {
      await queryInterface.addColumn('funnel', 'status_id', {
        type: Sequelize.INTEGER,
        allowNull: true
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const tableDefinition = await queryInterface.describeTable('funnel');

    if (tableDefinition['status_id']) {
      await queryInterface.removeColumn('funnel', 'status_id');
    }
  }
};
