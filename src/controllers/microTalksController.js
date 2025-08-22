const MicroTalksServices = require('../services/microTalksServices.js');

const { http } = require('../utils/index');

const service = new MicroTalksServices();

async function getAllMicroTalks(req, res, next) {
    try{
        const talks = await service.fetchAllMicroTalks();
        if (talks.length === 0) {
            return http.sendOk(res, `No se encontraron micro charlas.`, talks);
        } else {
            return http.sendOk(res, `${talks.length} micro charlas encontradas.`, talks);
        }
    }catch(error){
        next(error)
    }
}
async function getMicroTalk(req, res, next) {
    try{
        const { id } = req.params;
        const  talk = await service.fetchMicroTalk(id);
        if (!talk) {
            return http.badRequest(res, `No se encontró la micro charla.`, talk);
        } else {
            return http.sendOk(res, `Micro charla encontrada.`, talk);
        }
    }catch(error){
        next(error)
    }
}
async function getAllCategoryTalks(req, res, next) {
    try{
        const category = await service.fetchAllCategoryTalks();
        if (category.length === 0) {
            return http.sendOk(res, `No se encontraron categorías.`, category);
        } else {
            return http.sendOk(res, `${category.length} categorías encontradas.`, category);
        }
    }catch(error){
        next(error)
    }
}
async function getCategoryTalk(req, res, next) {
    try{
        const { id } = req.params;
        const  category = await service.fetchCategoryTalk(id);
        if (!category) {
            return http.badRequest(res, `No se encontró la categoría.`, category);
        } else {
            return http.sendOk(res, `Categoría encontrada.`, category);
        }
    }catch(error){
        next(error)
    }
}
async function createMicroTalk(req, res, next) {
    try{
        const {title,author,description,videoUrl,categoryId,tags} = req.body;
        if (!title || !author || !description || !videoUrl || !categoryId) {
            return http.badRequest(res, `Campos faltantes.`);
        }
        const createdMicroTalk = await service.createMicroTalk(title,author,description,videoUrl,categoryId,tags);
        if(!createdMicroTalk){
            return http.badRequest(res, `No se pudo guardar la micro charla.`);
        } else {
            return http.sendOk(res, 'Micro charla guardada correctamente.', createdMicroTalk);
        }
    }catch(error){
        next(error)
    }
}
async function createCategoryTalk(req, res, next) {
    try{
        const {name} = req.body;
        if (!name) {
            return http.badRequest(res, `Nombre faltante.`);
        }
        const createdCategoryTalk = await service.createCategoryTalk(name);
        if(!createdCategoryTalk){
            return http.badRequest(res, `No se pudo guardar la categoría.`);
        } else {
            return http.sendOk(res, 'Categoría guardada correctamente.', createdCategoryTalk);
        }
    }catch(error){
        next(error)
    }
}
async function updateMicroTalk(req, res, next) {
    try{
        const {id} = req.params;
        const {title,author,description,videoUrl,categoryId,tags} = req.body;
        if (!title || !author || !description || !videoUrl || !categoryId) {
            return http.badRequest(res, `Campos faltantes.`);
        }
        const updateTalk = await service.updateMicroTalk(id,title,author,description,videoUrl,categoryId,tags);
        if(!updateTalk){
            return http.badRequest(res, `Error al editar la micro charla.`);
        } else {
            return http.sendOk(res, 'Micro charla editada correctamente.', updateTalk);
        }
    }catch(error){
        next(error)
    }
}
async function updateCategoryTalk(req, res, next) {
    try{
        const {id} = req.params;
        const {name} = req.body;
        if (!name) {
            return http.badRequest(res, `Nombre faltante.`);
        }
        const updateCategory = await service.updateCategoryTalk(id,name);
        if(!updateCategory){
            return http.badRequest(res, `Error al editar la categoría.`);
        } else {
            return http.sendOk(res, 'Categoría editada correctamente.', updateCategory);
        }
    }catch(error){
        next(error)
    }
}
async function updateMicroTalkStatus(req, res, next) {
    try{
        const {id} = req.params;
        const {status} = req.body;

        const talkStatus = await service.updateMicroTalkStatus(id,status);
        if (!talkStatus) {
            return http.badRequest(res, `Error al editar el estado`);
        } else {
            return http.sendOk(res, 'Estado editado correctamente', talkStatus);
        }
    }catch(error){
        next(error)
    }
}
async function updateCategoryTalkStatus(req, res, next) {
    try{
        const {id} = req.params;
        const {status} = req.body;

        const categoryStatus = await service.updateCategoryTalkStatus(id,status);
        if (!categoryStatus) {
            return http.badRequest(res, `Error al editar el estado`);
        } else {
            return http.sendOk(res, 'Estado editado correctamente', categoryStatus);
        }
    }catch(error){
        next(error)
    }
}

module.exports ={
    getAllMicroTalks,
    getMicroTalk,
    getAllCategoryTalks,
    getCategoryTalk,
    createMicroTalk,
    createCategoryTalk,
    updateMicroTalk,
    updateCategoryTalk,
    updateMicroTalkStatus,
    updateCategoryTalkStatus
}