const { DataTypes, Model } = require('sequelize');

class ProfileInvitationsModel extends Model {
  static ProfileInvitationsSchema = {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    isAdmin: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    token: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    sentAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: 'sent_at'
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'expires_at',
      defaultValue: () => {
        const now = new Date();
        now.setDate(now.getDate() + 7);
        return now;
      }
    }
  };

  static initialize(sequelize) {
    this.init(this.ProfileInvitationsSchema, {
      sequelize,
      modelName: 'profileInvitation',
      timestamps: false,
      freezeTableName: true
    });
  }
}

module.exports = ProfileInvitationsModel;
