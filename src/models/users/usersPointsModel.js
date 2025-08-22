const { DataTypes, Model } = require('sequelize');

class UsersPointsModel extends Model {
    static usersPointsSchema ={
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        usersId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'users_id'
        },
        microTalksLogId: {
            type: DataTypes.INTEGER,
            allowNull: true,
            field: 'microTalksLog_id'
        },
        points: {
            type: DataTypes.INTEGER,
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
    }
    static initialize(sequelize) {
        this.init(this.usersPointsSchema, {
        sequelize,
        modelName: 'usersPoints',
        timestamps: true,
        paranoid: true,
        freezeTableName: true
        });
    };
    static associate(models) {
        this.belongsTo(models.microTalksLog, {
            foreignKey: 'microTalksLogId',
            as: 'microTalksLog'
        });
        this.belongsTo(models.users, {
            foreignKey: 'usersId',
            as: 'users'
        });
    }
}

module.exports = UsersPointsModel