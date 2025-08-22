const { DataTypes, Model } = require('sequelize');

class FunnelQuestionnaireModel extends Model {
  static FunnelQuestionnaireSchema = {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    funnelStageId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'funnel_stage_id'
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
    this.init(this.FunnelQuestionnaireSchema, {
      sequelize,
      modelName: 'funnelQuestionnaire',
      timestamps: false,
      freezeTableName: true
    });
  }
  static associate(models) {
    this.belongsTo(models.funnelStage, {
      foreignKey: 'funnelStageId',
      as: 'stage'
    });
    this.hasMany(models.funnelQuestionField, {
      foreignKey: 'funnelQuestionnaireId',
      as: 'fields'
    });
  }
}

module.exports = FunnelQuestionnaireModel;
