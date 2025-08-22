const { DataTypes, Model } = require('sequelize');

class MotivationalPhrasesModel extends Model {
    static motivationalPhrasesSchema = {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        phrase: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        author: {
            type: DataTypes.STRING,
            allowNull: false,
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
        this.init(this.motivationalPhrasesSchema, {
            sequelize,
            modelName: 'motivationalPhrases',
            timestamps: true,
            paranoid: true,
            freezeTableName: true
        });
    }
}

module.exports = MotivationalPhrasesModel