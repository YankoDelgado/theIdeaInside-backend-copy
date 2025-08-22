const { Router } = require('express');
const { microTalksController } = require('../controllers/index.js');

const validateFields = require('../middlewares/validateFields.js');
const { isValidToken } = require('../middlewares/jwtHandler.js');

const router = Router();

// Fetch
router.get('/all-microTalks', isValidToken(['admin']) , microTalksController.getAllMicroTalks);
router.get(
    '/microTalk/:id',
    validateFields(['id'],'params'),
    isValidToken(['admin']) ,
    microTalksController.getMicroTalk
);
router.get('/all-categories', isValidToken(['admin']) , microTalksController.getAllCategoryTalks);
router.get(
    '/category/:id',
    validateFields(['id'],'params'),
    isValidToken(['admin']) ,
    microTalksController.getCategoryTalk
);
// Create
router.post(
    '/create-microTalk',
    validateFields(['title','author','description','videoUrl','categoryId'],'body'),
    isValidToken(['admin']) ,
    microTalksController.createMicroTalk
);
router.post(
    '/create-category',
    validateFields(['name'],'body'),
    isValidToken(['admin']) ,
    microTalksController.createCategoryTalk
);
// Update
router.put(
    '/edit-microTalk/:id',
    validateFields(['id'],'params'),
    validateFields(['title','author','description','videoUrl','categoryId'],'body'),
    isValidToken(['admin']) ,
    microTalksController.updateMicroTalk
);
router.put(
    '/edit-category/:id',
    validateFields(['id'],'params'),
    validateFields(['name'],'body'),
    isValidToken(['admin']) ,
    microTalksController.updateCategoryTalk
);
router.put(
    '/edit-status/:id',
    validateFields(['id'],'params'),
    validateFields(['status'],'body'),
    isValidToken(['admin']) ,
    microTalksController.updateMicroTalkStatus
)
router.put(
    '/edit-status-category/:id',
    validateFields(['id'],'params'),
    validateFields(['status'],'body'),
    isValidToken(['admin']) ,
    microTalksController.updateCategoryTalkStatus
)

module.exports = router;