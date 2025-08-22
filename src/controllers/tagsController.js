const TagsServices = require('../services/tagsServices.js');

const { http } = require('../utils/index');

const services = new TagsServices();

async function getTags(req, res, next) {
  try {
    const { type } = req.params;
    if (!type) {
      return http.badRequest(res, `tipo faltante`);
    }

    const tags = await services.fetchAllTags(type);

    if (tags.length === 0) {
      return http.sendOk(res, `No se encontraron tags`, tags);
    } else {
      return http.sendOk(res, `${tags.length} tags Encontradas`, tags);
    }
  } catch (error) {
    next(error);
  }
}

async function getMicroTalkTags(req, res, next) {
  try {
    const { id } = req.params;

    const tags = await services.fetchMicroTalkTags(id);

    if (tags.length === 0) {
      return http.sendOk(res, `No se encontraron tags`, tags);
    } else {
      return http.sendOk(res, `${tags.length} tags Encontradas`, tags);
    }
  } catch (error) {
    next(error);
  }
}

async function getTagCategoryClient(req, res, next) {
  try {
    const { id } = req.params;

    const tags = await services.fetchTagCategoryClient(id);

    if (tags.length === 0) {
      return http.sendOk(res, `No se encontraron tags`, tags);
    } else {
      return http.sendOk(res, `${tags.length} tags Encontradas`, tags);
    }
  } catch (error) {
    next(error);
  }
}

async function createTag(req, res, next) {
  try {
    const { name, type } = req.body;

    if (!name || !type) {
      return http.badRequest(res, `Campos faltantes.`);
    }

    const createdTag = await services.createTag(name, type);

    if (!createdTag) {
      return http.badRequest(res, `No se pudo guardar la tag.`);
    } else {
      return http.sendOk(res, 'Tag guardada correctamente.', createdTag);
    }
  } catch (error) {
    next(error);
  }
}

async function createMicroTalkTags(req, res, next) {
  try {
    const { tagId, microTalksId } = req.body;

    if (!tagId || !microTalksId) {
      return http.badRequest(res, `Campos faltantes.`);
    }

    const createdTag = await services.createMicroTalkTags(tagId, microTalksId);

    if (!createdTag) {
      return http.badRequest(res, `No se pudo guardar las tags de MicroCharla.`);
    } else {
      return http.sendOk(res, 'tags de MicroCharla guardadas correctamente.', createdTag);
    }
  } catch (error) {
    next(error);
  }
}

async function createTagCategoryClient(req, res, next) {
  try {
    const { tagId, clientsId } = req.body;

    if (!tagId || !clientsId) {
      return http.badRequest(res, `Campos faltantes.`);
    }

    const createdTag = await services.createTagCategoryClient(tagId, clientsId);

    if (!createdTag) {
      return http.badRequest(res, `No se pudo guardar las tags de MicroCharla.`);
    } else {
      return http.sendOk(res, 'tags de MicroCharla guardadas correctamente.', createdTag);
    }
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getTags,
  getMicroTalkTags,
  getTagCategoryClient,
  createTag,
  createMicroTalkTags,
  createTagCategoryClient
};
