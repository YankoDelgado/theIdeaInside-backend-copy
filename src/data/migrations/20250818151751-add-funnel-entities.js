'use strict';

const FunnelModel = require('../../models/funnel/funnelModel.js');
const FunnelQuestionFieldModel = require('../../models/funnel/funnelQuestionFieldModel.js');
const FunnelQuestionnaireModel = require('../../models/funnel/funnelQuestionnaireModel.js');
const FunnelStageModel = require('../../models/funnel/funnelStageModel.js');
const FunnelReviewFieldModel = require('../../models/funnel/review/funnelReviewFieldModel.js');
const FunnelReviewQuestionnaireModel = require('../../models/funnel/review/funnelReviewQuestionnaireModel.js');

module.exports = {
  async up(queryInterface, Sequelize) {
    // roles

    await queryInterface.createTable('funnel', FunnelModel.FunnelModelSchema, {
      ifNotExists: true
    });
    await queryInterface.createTable('funnelStage', FunnelStageModel.FunnelStageModelSchema, {
      ifNotExists: true
    });
    await queryInterface.createTable(
      'funnelQuestionnaire',
      FunnelQuestionnaireModel.FunnelQuestionnaireSchema,
      {
        ifNotExists: true
      }
    );
    await queryInterface.createTable(
      'funnelQuestionField',
      FunnelQuestionFieldModel.FunnelQuestionFieldModelSchema,
      {
        ifNotExists: true
      }
    );
    await queryInterface.createTable(
      'funnelReviewQuestionnaire',
      FunnelReviewQuestionnaireModel.FunnelReviewQuestionnaireSchema,
      {
        ifNotExists: true
      }
    );
    await queryInterface.createTable(
      'funnelReviewField',
      FunnelReviewFieldModel.FunnelReviewFieldModelSchema,
      {
        ifNotExists: true
      }
    );
  },

  async down(queryInterface) {
    await queryInterface.dropTable('funnelReviewField');
    await queryInterface.dropTable('funnelReviewQuestionnaire');
    await queryInterface.dropTable('funnelQuestionField');
    await queryInterface.dropTable('funnelQuestionnaire');
    await queryInterface.dropTable('funnelStage');
    await queryInterface.dropTable('funnel');
  }
};
