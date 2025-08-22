const bcrypt = require('bcrypt');
const MotivationalPhrasesModel = require('../models/motivationalPhrases/motivationalPhrasesModel.js');

class MotivationalPhrasesServices {
    async fetchAllPhrases() {
        try {
            const phrases = await MotivationalPhrasesModel.findAll({
                order: [
                    ['id', 'ASC']  // Orden ascendente por id
                ]
            });

            return phrases.map((item) => ({
                id: item.id,
                phrase: item.phrase,
                author: item.author,
                isActive: item.isActive
            }));

        } catch (error) {
            throw error;
        }
    }
    async fetchPhrase(id){
        try{
            const existingPhrase = await MotivationalPhrasesModel.findOne({where: {id}});
            if(!existingPhrase) throw new Error('Frase no encontrada.');
            
            return {
                id: existingPhrase.id,
                phrase: existingPhrase.phrase,
                author: existingPhrase.author,
            }
        } catch (error){
            throw error;
        }
    }
    async createPhrase(phrase,author){
        try{
            const existingPhrase = await MotivationalPhrasesModel.findOne({where: {phrase}});
            if(existingPhrase) throw new Error('Esta frase ya se encuentra registrada.');

            const createdPhrase = await MotivationalPhrasesModel.create({
                phrase,
                author
            });

            return createdPhrase;
        } catch (error){
            throw error;
        }
    }
    async updatePhraseDetails(id,phrase,author){
        const existingPhrase = await MotivationalPhrasesModel.findOne({where: {id}});
        if(!existingPhrase) throw new Error('Frase no encontrada.');
        try{
            existingPhrase.phrase = phrase;
            existingPhrase.author = author;
            existingPhrase.updateAt = new Date();

            await existingPhrase.save();

            return existingPhrase;
        } catch (error){
            throw error;
        }
    }
    async updatePhraseStatus(id,status){
        const existingPhrase = await MotivationalPhrasesModel.findOne({where: {id}});
        if(!existingPhrase) throw new Error('Frase no encontrada.');
        try{
            existingPhrase.isActive = status
            existingPhrase.updateAt = new Date();

            await existingPhrase.save();

            return existingPhrase;
        } catch (error){
            throw error;
        }
    }
}

module.exports = MotivationalPhrasesServices