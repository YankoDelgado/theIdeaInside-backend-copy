const { DataTypes, Model } = require('sequelize');

class MicroTalksModel extends Model {
    static microTalksSchema = {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        author: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        videoUrl: {
            type: DataTypes.STRING,
            allowNull: false,
            field: 'video_url',
        },
        categoryId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'category_id'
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
        this.init(this.microTalksSchema, {
        sequelize,
        modelName: 'microTalks',
        timestamps: true,
        paranoid: true,
        freezeTableName: true
        });
    };
    static associate(models) {
        this.belongsTo(models.categoryTalks, {
            foreignKey: 'categoryId',
            as: 'category'
        });
        this.hasMany(models.microTalksLog, {
            foreignKey: 'microTalksId',
            as: 'microTalksLog'
        });
        this.hasMany(models.microTalkTags, {
            foreignKey: 'microTalkId',
            as: 'microTalkTags'
        });
    }
}

module.exports = MicroTalksModel