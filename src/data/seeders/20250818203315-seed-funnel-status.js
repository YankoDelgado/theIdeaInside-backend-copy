'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const statuses = [
      { id: 1, name: 'Oculto' },
      { id: 2, name: 'Borrador' },
      { id: 3, name: 'Publicado' }
    ];

    for (const status of statuses) {
      const [result] = await queryInterface.sequelize.query(
        `SELECT id FROM "funnelStatus" WHERE id = ${status.id}`
      );

      if (result.length === 0) {
        await queryInterface.bulkInsert('funnelStatus', [
          {
            ...status,
            created_at: new Date(),
            updated_at: new Date()
          }
        ]);
      }
    }
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('roles', {
      name: ['Oculto', 'Borrador', 'Publicado']
    });
    await queryInterface.bulkDelete('funnelStatus', null, {});
  }
};
