const { DataTypes, Model } = require('sequelize');

class FunnelStatusModel extends Model {
  static StatusSchema = {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      field: 'created_at'
    },
    updatedAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      field: 'updated_at'
    }
  };

  static initialize(sequelize) {
    this.init(this.StatusSchema, {
      sequelize,
      modelName: 'funnelStatus',
      timestamps: true,
      freezeTableName: true
    });
  }

  static associate(models) {
    this.hasMany(models.funnel, {
      foreignKey: 'statusId',
      as: 'funnels'
    });
  }
}

module.exports = FunnelStatusModel;
