'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const roles = [
      {
        name: 'Admin'
      },
      {
        name: 'Users'
      }
    ];

    for (const role of roles) {
      const [results] = await queryInterface.sequelize.query(
        `SELECT id FROM "roles" WHERE name = '${role.name}'`
      );

      if (results.length === 0) {
        await queryInterface.bulkInsert('roles', [
          {
            ...role,
            created_at: new Date(),
            updated_at: new Date()
          }
        ]);
      }
    }

    const statuses = [
      { id: 1, name: 'Activo' },
      { id: 2, name: 'Inactivo' },
      { id: 3, name: 'Invitado' }
    ];

    for (const status of statuses) {
      const [result] = await queryInterface.sequelize.query(
        `SELECT id FROM "profileStatus" WHERE id = ${status.id}`
      );

      if (result.length === 0) {
        await queryInterface.bulkInsert('profileStatus', [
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
      name: ['Admin', 'Users']
    });
    await queryInterface.bulkDelete('profileStatus', null, {});
  }
};
