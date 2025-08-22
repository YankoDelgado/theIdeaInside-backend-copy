'use strict';
const MotivationalPhrasesModel = require('../../models/motivationalPhrases/motivationalPhrasesModel.js')

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('motivationalPhrases', MotivationalPhrasesModel.motivationalPhrasesSchema, {
      ifNotExists: true
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('motivationalPhrases');
  }
};
