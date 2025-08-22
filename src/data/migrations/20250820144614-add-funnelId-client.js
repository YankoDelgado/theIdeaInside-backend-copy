'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Revisar si la columna ya existe
    const tableDefinition = await queryInterface.describeTable('clients');
    if (!tableDefinition.funnel_id) {
      await queryInterface.addColumn('clients', 'funnel_id', {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'funnel', // nombre de la tabla de Funnels
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      });
    }
  },

  async down(queryInterface, Sequelize) {
    const tableDefinition = await queryInterface.describeTable('clients');
    if (tableDefinition.funnel_id) {
      await queryInterface.removeColumn('clients', 'funnel_id');
    }
  }
};
