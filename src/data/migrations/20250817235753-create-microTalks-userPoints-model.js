'use strict';
const CategoryTalksModel = require('../../models/microTalks/categoryTalksModel.js');
const MicroTalksModel = require('../../models/microTalks/microTalksModel.js');
const MicroTalksLog = require('../../models/microTalks/microTalksLog.js');
const UsersPointsModel = require('../../models/users/usersPointsModel.js');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    //category
    await queryInterface.createTable('categoryTalks', CategoryTalksModel.categoryTalksSchema, {
      ifNotExists: true
    });
    //microTalks
    await queryInterface.createTable('microTalks', MicroTalksModel.microTalksSchema, {
      ifNotExists: true
    });
    //microTalksLog
    await queryInterface.createTable('microTalksLog', MicroTalksLog.microTalksLogSchema, {
      ifNotExists: true
    })
    //userPoints
    await queryInterface.createTable('usersPoints', UsersPointsModel.usersPointsSchema, {
      ifNotExists: true
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('categoryTalks');
    await queryInterface.dropTable('microTalks');
    await queryInterface.dropTable('microTalksLog');
    await queryInterface.dropTable('usersPoints');
  }
};
