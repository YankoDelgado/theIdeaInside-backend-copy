const { DataTypes, Model } = require('sequelize');

class FunnelStageModel extends Model {
  static FunnelStageModelSchema = {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    approvalRecommendation: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'approval_recommendation'
    },
    funnelId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'funnel_id'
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
    deletedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'deleted_at'
    }
  };

  static initialize(sequelize) {
    this.init(this.FunnelStageModelSchema, {
      sequelize,
      modelName: 'funnelStage',
      timestamps: false,
      freezeTableName: true
    });
  }
  static associate(models) {
    this.belongsTo(models.funnel, {
      foreignKey: 'funnelId',
      as: 'funnel'
    });
    this.hasOne(models.funnelQuestionnaire, {
      foreignKey: 'funnelStageId',
      as: 'questionnaire'
    });
    this.hasOne(models.funnelReviewQuestionnaire, {
      foreignKey: 'funnelStageId',
      as: 'reviewQuestionnaire'
    });
  }
}

module.exports = FunnelStageModel;
