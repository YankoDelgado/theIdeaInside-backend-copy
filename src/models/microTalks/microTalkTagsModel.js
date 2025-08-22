const { DataTypes, Model } = require('sequelize');

class microTalkTagsModel extends Model {
    static microTalkTagsSchema = {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        tagId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'tag_id'
        },
        microTalkId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: 'microTalk_id'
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
        this.init(this.microTalkTagsSchema, {
            sequelize,
            modelName: 'microTalkTags',
            timestamps: true,
            paranoid: true,
            freezeTableName: true
        });
    };
    static associate(models) {
        this.belongsTo(models.tags, {
            foreignKey: 'tagId',
            as: 'tags'
        });
        this.belongsTo(models.microTalks, {
            foreignKey: 'microTalkId',
            as: 'microTalks'
        });
    }
}

module.exports = microTalkTagsModel