const { DataTypes, Model } = require('sequelize');

class UserModel extends Model {
  static UserSchema = {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    profileId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'profile_id'
    },
    clientId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'client_id'
    },
    isClientAdmin: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: 'is_client_admin'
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
    this.init(this.UserSchema, {
      sequelize,
      modelName: 'users',
      timestamps: true,
      paranoid: true,
      freezeTableName: true
    });
  }

  static associate(models) {
    // User belongs to a profile
    this.belongsTo(models.profiles, {
      foreignKey: 'profileId',
      as: 'profile'
    });

    // User belongs to a client
    this.belongsTo(models.clients, {
      foreignKey: 'clientId',
      as: 'client'
    });

    this.hasMany(models.usersPoints, {
        foreignKey: 'usersId',
        as: 'usersPoints'
    })
  }
}

module.exports = UserModel;
