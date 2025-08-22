const { DataTypes, Model } = require('sequelize');

class TagCategoryClientModel extends Model {
  static tagCategoryClientModelSchema = {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    tagId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'tag_id'
    },
    clientId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'client_id'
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
    this.init(this.tagCategoryClientModelSchema, {
      sequelize,
      modelName: 'tagCategoryClient',
      timestamps: true,
      paranoid: true,
      freezeTableName: true
    });
  }
  static associate(models) {
    this.belongsTo(models.tags, {
      foreignKey: 'tagId',
      as: 'tags'
    });
    this.belongsTo(models.clients, {
      foreignKey: 'clientId',
      as: 'client'
    });
  }
}

module.exports = TagCategoryClientModel;
