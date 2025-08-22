const { DataTypes, Model } = require('sequelize');

class GamificationModel extends Model {
    static GamificationSchema = {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        points: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'points'
        },
        isActive:{
            type: DataTypes.BOOLEAN,
            allowNull: false,
            field: 'status',
            defaultValue: true,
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
    }
    static initialize(sequelize) {
        this.init(this.GamificationSchema, {
            sequelize,
            modelName: 'gamification',
            timestamps: true,
            paranoid: true,
            freezeTableName: true
        });
    }
    static associate(models) {
        this.hasMany(models.microTalksLog, {
            foreignKey: 'gamificationId',
            as: 'microTalksLog'
        });
    }
}

module.exports = GamificationModel