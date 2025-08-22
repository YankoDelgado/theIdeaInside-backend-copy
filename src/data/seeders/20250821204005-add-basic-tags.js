'use strict';

const { Op } = require('sequelize');

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    const categoryTags = [
      'Inmobiliaria',
      'Construcción',
      'Gobierno',
      'Educación',
      'Salud',
      'Servicios',
      'Consultoría',
      'Energía',
      'Seguridad',
      'Alimentos'
    ];

    const microTalkTags = ['Creatividad', 'Innovación', 'Modelo de negocio', 'Motivación'];

    // Obtener todos los tags existentes
    const existingTags = await queryInterface.sequelize.query(
      `SELECT name FROM tags WHERE name IN (:names)`,
      {
        replacements: { names: [...categoryTags, ...microTalkTags] },
        type: queryInterface.sequelize.QueryTypes.SELECT
      }
    );

    const existingNames = existingTags.map((t) => t.name);

    // Filtrar solo los que no existen
    const newCategoryTags = categoryTags
      .filter((name) => !existingNames.includes(name))
      .map((name) => ({
        name,
        type: 'category',
        created_at: now,
        updated_at: now
      }));

    const newMicroTalkTags = microTalkTags
      .filter((name) => !existingNames.includes(name))
      .map((name) => ({
        name,
        type: 'microTalks',
        created_at: now,
        updated_at: now
      }));

    // Insertar solo los nuevos
    await queryInterface.bulkInsert('tags', [...newCategoryTags, ...newMicroTalkTags], {});
  },

  async down(queryInterface, Sequelize) {
    const allTags = [
      'Inmobiliaria',
      'Construcción',
      'Gobierno',
      'Educación',
      'Salud',
      'Servicios',
      'Consultoría',
      'Energía',
      'Seguridad',
      'Alimentos',
      'Creatividad',
      'Innovación',
      'Modelo de negocio',
      'Motivación'
    ];

    await queryInterface.bulkDelete(
      'tags',
      {
        name: { [Op.in]: allTags }
      },
      {}
    );
  }
};
