const { DataTypes, Model } = require('sequelize');

class TagsModel extends Model {
  static tagsSchema = {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    type: {
      type: DataTypes.STRING,
      allowNull: false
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
    this.init(this.tagsSchema, {
      sequelize,
      modelName: 'tags',
      timestamps: true,
      paranoid: true,
      freezeTableName: true
    });
  }
  static associate(models) {
    this.hasMany(models.microTalkTags, {
      foreignKey: 'tagId',
      as: 'microTalkTags'
    });
    this.hasMany(models.tagCategoryClient, {
      foreignKey: 'tagId',
      as: 'CategoryClientTags'
    });
  }
}

module.exports = TagsModel;
