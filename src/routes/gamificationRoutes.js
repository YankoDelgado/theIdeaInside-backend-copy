const { Router } = require('express');
const { gamificationController } = require('../controllers/index.js');

const validateFields = require('../middlewares/validateFields.js');
const { isValidToken } = require('../middlewares/jwtHandler.js');

const router = Router();

router.get('/all-gamifications', isValidToken(['admin']) , gamificationController.getScores);
router.put(
    '/update-score/:id',
    validateFields(['id'],'params'),
    validateFields(['points', 'status'], 'body'),
    isValidToken(['admin']),
    gamificationController.updateScores
);

module.exports = router;