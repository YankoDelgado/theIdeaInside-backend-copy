'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const scores = [
      {name: 'Puntos por Inicio de Sesión', points: 10},
      {name: 'Puntos por Crear un Proyecto', points:50},
      {name: 'Puntos por Avanzar de Etapa en Proyecto', points:20},
      {name: 'Puntos por Terminar un Proyecto', points:10},
      {name: 'Puntos por Ver una MicroCharla', points:50},
      {name: 'Puntos por Contestar un Contenido Interactivo', points:20},
      {name: 'Puntos por Finalizar un Contenido Interactivo', points:20},
    ];
    for (const score of scores) {
      const [results] = await queryInterface.sequelize.query(
        `SELECT id FROM "gamification" WHERE name = '${score.name}'`
      );

      if (results.length === 0) {
        await queryInterface.bulkInsert('gamification', [
          {
            ...score,
            created_at: new Date(),
            updated_at: new Date()
          }
        ]);
      }
    }
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('gamification', null, {});
  }
};
