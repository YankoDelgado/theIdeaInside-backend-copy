const bcrypt = require('bcrypt');
const CategoryTalksModel = require('../models/microTalks/categoryTalksModel.js');
const MicroTalksModel = require('../models/microTalks/microTalksModel.js');
const MicroTalkTagsModel = require('../models/microTalks/microTalkTagsModel.js');
const TagsModel = require('../models/tags/tagsModel.js');
const microTalkTagsModel = require('../models/microTalks/microTalkTagsModel.js');
/* const MicroTalksLogModel = require('../models/microTalks/microTalksLog.js'); */

class microTalksServices {
  async fetchAllMicroTalks() {
    try {
      const talks = await MicroTalksModel.findAll({
        include: [
          { model: CategoryTalksModel, as: 'category' },
          {
            model: microTalkTagsModel,
            as: 'microTalkTags',
            include: [{ model: TagsModel, as: 'tags' }]
          }
        ],
        order: [
          ['id', 'ASC'] // Orden ascendente por id
        ]
      });

      return talks.map((item) => ({
        id: item.id,
        title: item.title,
        author: item.author,
        description: item.description,
        videoUrl: item.videoUrl,
        categoryId: item.categoryId,
        tags: item.microTalkTags.map((mtTag) => mtTag.tags.name),
        isActive: item.isActive
      }));
    } catch (error) {
      throw error;
    }
  }
  async fetchMicroTalk(id) {
    try {
      const talk = await MicroTalksModel.findOne({
        include: [
          { model: CategoryTalksModel, as: 'category' },
          {
            model: microTalkTagsModel,
            as: 'microTalkTags',
            include: [{ model: TagsModel, as: 'tags' }]
          }
        ],
        where: { id }
      });
      if (!talk) throw new Error('Micro charla no encontrada.');

      return {
        id: talk.id,
        title: talk.title,
        author: talk.author,
        description: talk.description,
        videoUrl: talk.videoUrl,
        categoryId: talk.categoryId,
        tags: talk.microTalkTags.map((mtTag) => mtTag.tags.name)
      };
    } catch (error) {
      throw error;
    }
  }
  async fetchAllCategoryTalks() {
    try {
      const category = await CategoryTalksModel.findAll({
        order: [
          ['id', 'ASC'] // Orden ascendente por id
        ]
      });
      return category.map((item) => ({
        id: item.id,
        name: item.name,
        isActive: item.isActive
      }));
    } catch (error) {
      throw error;
    }
  }
  async fetchCategoryTalk(id) {
    try {
      const category = await CategoryTalksModel.findOne({
        where: { id }
      });
      if (!category) throw new Error('Categoría no encontrada.');

      return {
        id: category.id,
        name: category.name
      };
    } catch (error) {
      throw error;
    }
  }
  async createMicroTalk(title, author, description, videoUrl, categoryId, tags) {
    try {
      const existingMicroTalk = await MicroTalksModel.findOne({ where: { title } });
      if (existingMicroTalk) throw new Error('Esta micro charla ya se encuentra registrada.');

      const createdMicroTalk = await MicroTalksModel.create({
        title,
        author,
        description,
        videoUrl,
        categoryId
      });

      if (tags.length > 0) {
        const existingTags = await TagsModel.findAll({
          where: { type: 'microTalks' }
        });

        const existingNames = existingTags.map((tag) => tag.name);

        for (const tagName of tags) {
          let tag;

          if (!existingNames.includes(tagName)) {
            tag = await TagsModel.create({
              name: tagName,
              type: 'microTalks'
            });
          } else {
            tag = existingTags.find((t) => t.name === tagName);
          }

          await microTalkTagsModel.create({
            tagId: tag.id,
            microTalkId: createdMicroTalk.id
          });
        }
      }

      return createdMicroTalk;
    } catch (error) {
      throw error;
    }
  }
  async createCategoryTalk(name) {
    try {
      const existingCategory = await CategoryTalksModel.findOne({ where: { name } });
      if (existingCategory) throw new Error('Esta categoría ya se encuentra registrada.');

      const createdCategory = await CategoryTalksModel.create({
        name
      });

      return createdCategory;
    } catch (error) {
      throw error;
    }
  }
  async updateMicroTalk(id, title, author, description, videoUrl, categoryId, tags) {
    const existingMicroTalk = await MicroTalksModel.findOne({ where: { id } });
    if (!existingMicroTalk) throw new Error('Micro charla no encontrada.');
    try {
      existingMicroTalk.title = title;
      existingMicroTalk.author = author;
      existingMicroTalk.description = description;
      existingMicroTalk.videoUrl = videoUrl;
      existingMicroTalk.categoryId = categoryId;
      existingMicroTalk.updatedAt = new Date();

      if (tags.length > 0) {
        await microTalkTagsModel.destroy({
          where: { microTalkId: existingMicroTalk.id }
        });
        const existingTags = await TagsModel.findAll({
          where: { type: 'microTalks' }
        });

        const existingNames = existingTags.map((tag) => tag.name);

        for (const tagName of tags) {
          let tag;

          if (!existingNames.includes(tagName)) {
            tag = await TagsModel.create({
              name: tagName,
              type: 'microTalks'
            });
          } else {
            tag = existingTags.find((t) => t.name === tagName);
          }

          await microTalkTagsModel.create({
            tagId: tag.id,
            microTalkId: existingMicroTalk.id
          });
        }
      }
      await existingMicroTalk.save();

      return existingMicroTalk;
    } catch (error) {
      throw error;
    }
  }
  async updateCategoryTalk(id, name) {
    const existingCategory = await CategoryTalksModel.findOne({ where: { id } });
    if (!existingCategory) throw new Error('Categoría no encontrada.');
    try {
      existingCategory.name = name;

      await existingCategory.save();

      return existingCategory;
    } catch (error) {
      throw error;
    }
  }
  async updateMicroTalkStatus(id, status) {
    const existingMicroTalk = await MicroTalksModel.findOne({ where: { id } });
    if (!existingMicroTalk) throw new Error('Micro charla no encontrada.');

    try {
      existingMicroTalk.isActive = status;
      existingMicroTalk.updateAt = new Date();

      await existingMicroTalk.save();

      return existingMicroTalk;
    } catch (error) {
      throw error;
    }
  }
  async updateCategoryTalkStatus(id, status) {
    const existingCategory = await CategoryTalksModel.findOne({ where: { id } });
    if (!existingCategory) throw new Error('Categoría no encontrada.');

    try {
      existingCategory.isActive = status;
      existingCategory.updateAt = new Date();

      await existingCategory.save();

      return existingCategory;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = microTalksServices;
