const { Router } = require('express');
const { tagsController } = require('../controllers/index.js');

const validateFields = require('../middlewares/validateFields.js');
const { isValidToken } = require('../middlewares/jwtHandler.js');

const router = Router();

router.get(
  '/all-tags/:type',
  isValidToken(['admin']),
  validateFields(['type'], 'params'),
  tagsController.getTags
);

router.get(
  '/tags-microTalks',
  isValidToken(['admin']),
  validateFields(['id'], 'params'),
  tagsController.getMicroTalkTags
);

router.get(
  '/tags-categoryClients',
  isValidToken(['admin']),
  validateFields(['id'], 'params'),
  tagsController.getTagCategoryClient
);

router.post(
  '/create-tag',
  validateFields(['name', 'type'], 'body'),
  /* isValidToken(['admin']) , */
  tagsController.createTag
);

router.post(
  '/create-microTalkTag',
  validateFields(['tagId', 'microTalksId'], 'body'),
  /* isValidToken(['admin']) , */
  tagsController.createMicroTalkTags
);

module.exports = router;
