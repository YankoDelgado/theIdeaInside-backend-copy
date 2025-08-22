const GamificationServices = require('../services/gamificationServices.js');

const { http } = require('../utils/index');

const service = new GamificationServices();

async function getScores(req, res, next) {
    try{
        const  scores = await service.fetchAllGamifications();
        if (scores.length === 0) {
            return http.sendOk(res, `No se encontraron puntajes`, scores);
        } else {
            return http.sendOk(res, `${scores.length} puntajes encontrados`, scores);
        }
    } catch (error){
        next(error);
    }
}

async function updateScores(req, res, next) {
    try{
        const { points, status } = req.body;
        const { id } = req.params;

        const maxPoints = await service.updateScores(id,points,status);
        if (!maxPoints) {
            return http.badRequest(res, `Error al editar los puntajes`);
        } else {
            return http.sendOk(res, 'Puntaje editado correctamente', maxPoints);
        }
    }catch (error){
        next(error);
    }
}


module.exports = {
    getScores,
    updateScores
}