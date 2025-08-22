const { DataTypes, Model } = require('sequelize');

class FunnelReviewFieldModel extends Model {
  static FunnelReviewFieldModelSchema = {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    funnelReviewQuestionnaireId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'funnel_review_questionnaire_id'
    },
    label: {
      type: DataTypes.STRING,
      allowNull: false
    },
    fieldType: {
      type: DataTypes.ENUM('text', 'textarea', 'radio', 'checkbox', 'file'),
      allowNull: false,
      field: 'field_type'
    },
    options: {
      type: DataTypes.JSON,
      allowNull: true
    },
    orderIndex: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'order_index'
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: DataTypes.NOW,
      field: 'created_at'
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: DataTypes.NOW,
      field: 'updated_at'
    },
    deletedAt: { type: DataTypes.DATE, allowNull: true, field: 'deleted_at' }
  };

  static initialize(sequelize) {
    this.init(this.FunnelReviewFieldModelSchema, {
      sequelize,
      modelName: 'funnelReviewField',
      timestamps: false,
      freezeTableName: true
    });
  }
  static associate(models) {
    this.belongsTo(models.funnelReviewQuestionnaire, {
      foreignKey: 'funnelReviewQuestionnaireId',
      as: 'reviewQuestionnaire'
    });
  }
}

module.exports = FunnelReviewFieldModel;
