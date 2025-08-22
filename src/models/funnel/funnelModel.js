const { DataTypes, Model } = require('sequelize');

class FunnelModel extends Model {
  static FunnelModelSchema = {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    statusId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'status_id'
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
    this.init(this.FunnelModelSchema, {
      sequelize,
      modelName: 'funnel',
      timestamps: false,
      freezeTableName: true
    });
  }
  static associate(models) {
    this.hasMany(models.funnelStage, {
      foreignKey: 'funnelId',
      as: 'stages'
    });
    this.belongsTo(models.funnelStatus, {
      foreignKey: 'statusId',
      as: 'status'
    });
    this.hasOne(models.clients, {
      foreignKey: 'funnelId',
      as: 'client'
    });
  }
}

module.exports = FunnelModel;
