const bcrypt = require('bcrypt');

const TagsModel = require('../models/tags/tagsModel.js');
const MicroTalkTagsModel = require('../models/microTalks/microTalkTagsModel.js');
const TagCategoryClientModel = require('../models/client/tagCategoryClientModel.js')

class TagServices {
    // tags
    async fetchAllTags(type) {
        try {
            const tags = await TagsModel.findAll({
                where: {type},
                order: [
                    ['id', 'ASC'] // Orden ascendente por id
                ]
            });

            return tags.map((item) => ({
                id: item.id,
                name: item.name,
                type: item.type,
            }));
        } catch (error) {
        throw error;
        }
    }
    async fetchMicroTalkTags(microTalksId) {
        try {
            const tags = await MicroTalkTagsModel.findAll({
                where: {microTalksId},
                order: [
                    ['id', 'ASC'] // Orden ascendente por id
                ]
            });

            return tags.map((item) => ({
                id: item.id,
                tagId: item.tagId,
                microTalksId: item.microTalksId,
            }));
        } catch (error) {
            throw error;
        }
    }
    async fetchTagCategoryClient(clientsId) {
        try {
            const tags = await TagCategoryClientModel.findAll({
                where: {clientsId},
                order: [
                    ['id', 'ASC'] // Orden ascendente por id
                ]
            });

            return tags.map((item) => ({
                id: item.id,
                tagId: item.tagId,
                clientsId: item.clientsId,
            }));
        } catch (error) {
            throw error;
        }
    }

    async createTag(name,type) {
        try {
            const lowerCaseName = name.toLowerCase();
            
            const existingTag = await TagsModel.findOne({
                where: {
                    name: lowerCaseName 
                }
            });
            if (existingTag) throw new Error('Esta tag ya se encuentra registrada.');
            
            const newTag = await TagsModel.create({
                name: lowerCaseName,
                type
            });

            return newTag;
        } catch (error) {
            throw error;
        }
    }
    // MicroTalkTags
    async createMicroTalkTags(tagId,microTalksId) {
        try {            
            const newTag = await MicroTalkTagsModel.create({
                tagId,
                microTalksId
            });

            return newTag;
        } catch (error) {
            throw error;
        }
    }
    // tagCategoryClient
    async createTagCategoryClient(tagId,clientsId) {
        try {
            const newTag = await TagCategoryClientModel.create({
                tagId,
                clientsId
            });

            return newTag;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = TagServices;