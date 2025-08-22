const { DataTypes, Model } = require('sequelize');

class ClientModel extends Model {
  static ClientSchema = {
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
    rut: {
      type: DataTypes.STRING,
      allowNull: false
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false
    },
    region: {
      type: DataTypes.STRING,
      allowNull: false
    },
    commune: {
      type: DataTypes.STRING,
      allowNull: false
    },
    funnelId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'funnel_id'
    },
    brandName: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'brand_name'
    },
    logoUrl: {
      type: DataTypes.STRING,
      allowNull: true,
      field: 'logo_url'
    },
    status: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: DataTypes.NOW,
      field: 'created_at'
    },
    plan1: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    plan2: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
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
    this.init(this.ClientSchema, {
      sequelize,
      modelName: 'clients',
      timestamps: true,
      paranoid: true,
      freezeTableName: true
    });
  }

  static associate(models) {
    this.hasMany(models.users, {
      foreignKey: 'clientId',
      as: 'users'
    });
    this.belongsTo(models.funnel, {
      foreignKey: 'funnelId',
      as: 'funnel'
    });
    this.hasMany(models.tagCategoryClient, {
      foreignKey: 'clientId',
      as: 'tagCategoryClient'
    });
  }
}

module.exports = ClientModel;
