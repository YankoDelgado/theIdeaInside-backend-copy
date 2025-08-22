'use strict';
const TagsModel = require('../../models/tags/tagsModel.js');
const microTalkTagsModel = require('../../models/microTalks/microTalkTagsModel.js');
const TagCategoryClientModel = require('../../models/client/tagCategoryClientModel.js')

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('tags', TagsModel.tagsSchema, {
      ifNotExists: true
    });
    await queryInterface.createTable('microTalkTags', microTalkTagsModel.microTalkTagsSchema, {
      ifNotExists: true
    });
    await queryInterface.createTable('tagCategoryClient', TagCategoryClientModel.tagCategoryClientModelSchema, {
      ifNotExists: true
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('tags');
    await queryInterface.dropTable('microTalkTags');
    await queryInterface.dropTable('tagCategoryClient');
  }
};
