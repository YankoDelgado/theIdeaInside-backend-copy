const { DataTypes, Model } = require('sequelize');

class RoleModel extends Model {
  static RoleSchema = {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'created_at'
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'updated_at'
    }
  };

  static initialize(sequelize) {
    this.init(this.RoleSchema, {
      sequelize,
      modelName: 'roles',
      timestamps: true,
      freezeTableName: true
    });
  }

  static associate(models) {
    this.hasMany(models.profiles, {
      foreignKey: 'roleId',
      as: 'profiles'
    });
  }
}

module.exports = RoleModel;
