const { DataTypes, Model } = require('sequelize');

class MicroTalksLogModel extends Model {
    static microTalksLogSchema = {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        microTalksId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'microTalks_id'
        },
        gamificationId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'gamification_id'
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
        this.init(this.microTalksLogSchema, {
        sequelize,
        modelName: 'microTalksLog',
        timestamps: true,
        paranoid: true,
        freezeTableName: true
        });
    };
    static associate(models) {
        this.belongsTo(models.microTalks, {
            foreignKey: 'microTalksId',
            as: 'microTalks'
        });
        this.belongsTo(models.gamification, {
            foreignKey: 'gamificationId',
            as: 'gamification'
        });
        this.hasMany(models.usersPoints, {
            foreignKey: 'microTalksLogId',
            as: 'usersPoints'
        })
    }
}

module.exports = MicroTalksLogModel