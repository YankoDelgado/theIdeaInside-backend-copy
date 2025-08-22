'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const tableDefinition = await queryInterface.describeTable('profiles');

    if (!tableDefinition['position']) {
      await queryInterface.addColumn('profiles', 'position', {
        type: Sequelize.STRING,
        allowNull: true
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const tableDefinition = await queryInterface.describeTable('profiles');

    if (tableDefinition['position']) {
      await queryInterface.removeColumn('profiles', 'position');
    }
  }
};
