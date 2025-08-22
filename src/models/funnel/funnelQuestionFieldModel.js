const { DataTypes, Model } = require('sequelize');

class FunnelQuestionFieldModel extends Model {
  static FunnelQuestionFieldModelSchema = {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    funnelQuestionnaireId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'funnel_questionnaire_id'
    },
    label: {
      type: DataTypes.STRING,
      allowNull: false
    },
    fieldType: {
      type: DataTypes.STRING,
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
    deletedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'deleted_at'
    }
  };

  static initialize(sequelize) {
    this.init(this.FunnelQuestionFieldModelSchema, {
      sequelize,
      modelName: 'funnelQuestionField',
      timestamps: false,
      freezeTableName: true
    });
  }
  static associate(models) {
    this.belongsTo(models.funnelQuestionnaire, {
      foreignKey: 'funnelQuestionnaireId',
      as: 'questionnaire'
    });
  }
}

module.exports = FunnelQuestionFieldModel;
