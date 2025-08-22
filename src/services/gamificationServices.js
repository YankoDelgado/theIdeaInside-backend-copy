const bcrypt = require('bcrypt');
const GamificationModel = require('../models/gamification/gamificationModel.js');

class GamificationServices {
    async fetchAllGamifications() {
        try {
            const gamification = await GamificationModel.findAll({
            order: [
                ['id', 'ASC']  // Orden ascendente por id
            ]
            });

            return gamification.map((item) => ({
                id: item.id,
                name: item.name,
                points: item.points,
                isActive: item.isActive
            }));

        } catch (error) {
            throw error;
        }
    }
    async updateScores(id, points, status) {
        const existingGamification = await GamificationModel.findOne({where:{id}});
        if (!existingGamification) throw new Error('Puntaje no encotrado');
        try {
            
            existingGamification.isActive = status
            
            existingGamification.updatedAt = new Date();
            existingGamification.points = points;
            await existingGamification.save();

            return existingGamification;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = GamificationServices