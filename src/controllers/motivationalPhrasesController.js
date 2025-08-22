const MotivationalPhrasesServices = require('../services/motivationalPhrasesServices.js')

const { http } = require('../utils/index');

const service = new MotivationalPhrasesServices()

async function getAllPhrases(req, res, next) {
    try{
            const  phrase = await service.fetchAllPhrases();
            if (phrase.length === 0) {
                return http.sendOk(res, `No se encontraron frases.`, phrase);
            } else {
                return http.sendOk(res, `${phrase.length} frases encontradas.`, phrase);
            }
        } catch (error){
            next(error);
        }
}
async function getPhrase(req, res, next) {
    try{
        const { id } = req.params;
        const  phrase = await service.fetchPhrase(id);
        if (!phrase) {
            return http.badRequest(res, `No se encontró la frase.`, phrase);
        } else {
            return http.sendOk(res, `Frase encontrada.`, phrase);
        }
    } catch (error){
        next(error);
    }
}
async function createPhrase(req, res, next) {
    try{
        const {phrase, author} = req.body;
        if (!phrase || !author) {
            return http.badRequest(res, `Frase o autor faltante.`);
        }
        const createdPhrase = await service.createPhrase(phrase,author);
        if(!createdPhrase){
            return http.badRequest(res, `No se pudo guardar la frase.`);
        } else {
            return http.sendOk(res, 'Frase guardada correctamente.', createdPhrase);
        }
    }catch(error){
        next(error)
    }
}
async function updatePhraseDetails(req, res, next) {
    try{
        const {id} = req.params;
        const {phrase,author} = req.body;
        if (!phrase || !author) {
            return http.badRequest(res, `Frase o autor faltante.`);
        }
        const updatePhrase = await service.updatePhraseDetails(id,phrase,author);
        if(!updatePhrase){
            return http.badRequest(res, `Error al editar la frase.`);
        } else {
            return http.sendOk(res, 'Frase editada correctamente.', updatePhrase);
        }
    } catch(error){
        next(error)
    }
}
async function updatePhraseStatus(req, res, next) {
    try{
        const {id} = req.params;
        const {status} = req.body;

        const phraseStatus = await service.updatePhraseStatus(id,status);
        if (!phraseStatus) {
            return http.badRequest(res, `Error al editar el estado`);
        } else {
            return http.sendOk(res, 'Estado editado correctamente', phraseStatus);
        }
    }catch(error){
        next(error)
    }
}
module.exports = {
    getAllPhrases,
    getPhrase,
    createPhrase,
    updatePhraseDetails,
    updatePhraseStatus
}