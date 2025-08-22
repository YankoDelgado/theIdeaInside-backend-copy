const { Router } = require('express');
const { motivationalPhrasesController } = require('../controllers/index.js');

const validateFields = require('../middlewares/validateFields.js');
const { isValidToken } = require('../middlewares/jwtHandler.js');

const router = Router();

router.get('/all-phrases', isValidToken(['admin']) , motivationalPhrasesController.getAllPhrases);
router.get(
    '/Phrase/:id',
    validateFields(['id'],'params'),
    isValidToken(['admin']) ,
    motivationalPhrasesController.getPhrase
);

router.post(
    '/create-phrase',
    validateFields(['phrase','author'],'body'),
    isValidToken(['admin']) ,
    motivationalPhrasesController.createPhrase
);

router.put(
    '/edit-phrase/:id',
    validateFields(['id'],'params'),
    validateFields(['phrase','author'],'body'),
    isValidToken(['admin']) ,
    motivationalPhrasesController.updatePhraseDetails
);

router.put(
    '/edit-status/:id',
    validateFields(['id'],'params'),
    validateFields(['status'],'body'),
    isValidToken(['admin']) ,
    motivationalPhrasesController.updatePhraseStatus
)

module.exports = router;