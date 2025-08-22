const { DataTypes, Model } = require('sequelize');

class CategoryTalksModel extends Model {
    static categoryTalksSchema = {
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
    };
    static initialize(sequelize) {
        this.init(this.categoryTalksSchema, {
            sequelize,
            modelName: 'categoryTalks',
            timestamps: true,
            paranoid: true,
            freezeTableName: true
        });
    }
    static associate(models) {
        this.hasMany(models.microTalks, {
            foreignKey: 'categoryId',
            as: 'microTalks'
        });
    }
}

module.exports = CategoryTalksModel