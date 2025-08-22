const { Router } = require('express');
const { funnelController } = require('../controllers/index.js');

const { isValidToken } = require('../middlewares/jwtHandler.js');
const validateFields = require('../middlewares/validateFields.js');

const router = Router();

// get
router.get(
  '/basic-funnel-info/:id',
  isValidToken(['admin']),
  validateFields(['id'], 'params'),
  funnelController.getBasicFunnelInfo
);
router.get(
  '/funnel-name/:funnelId',
  isValidToken(['admin']),
  validateFields(['funnelId'], 'params'),
  funnelController.getFunnelNameInfo
);
router.get(
  '/client-funnel/:clientId',
  isValidToken(['admin']),
  validateFields(['clientId'], 'params'),
  funnelController.getClientFunnel
);
router.get(
  '/all-basic-funnel-info',
  isValidToken(['admin']),
  funnelController.getAllBasicFunnelInfo
);
router.get('/all-client-funnel', isValidToken(['admin']), funnelController.getFunnelClients);

// post
router.post(
  '/stage-basic-info',
  isValidToken(['admin']),
  validateFields(['funnelId', 'stageOrder'], 'body'),
  funnelController.getStageInfo
);
router.post(
  '/create-funnel',
  isValidToken(['admin']),
  validateFields(['name'], 'body'),
  funnelController.createBasicFunnel
);
router.post(
  '/create-stage',
  isValidToken(['admin']),
  validateFields(['funnelId', 'stage', 'fields', 'reviewFields'], 'body'),
  funnelController.createSingleStage
);
//edit
router.put(
  '/edit-stage/:stageId',
  isValidToken(['admin']),
  validateFields(['stageId'], 'params'),
  validateFields(['funnelId', 'stage', 'fields', 'reviewFields'], 'body'),
  funnelController.editSingleStage
);
router.put(
  '/edit-funnel-stage/:funnelId',
  isValidToken(['admin']),
  validateFields(['funnelId'], 'params'),
  validateFields(['stages', 'statusId'], 'body'),
  funnelController.putFunnelStages
);
router.put(
  '/assign-funnel-client/:funnelId/:clientId',
  isValidToken(['admin']),
  validateFields(['funnelId', 'clientId'], 'params'),
  funnelController.putClientFunnel
);
router.put(
  '/edit-funnel-name/:funnelId',
  isValidToken(['admin']),
  validateFields(['funnelId'], 'params'),
  validateFields(['name'], 'body'),
  funnelController.putFunnelName
);
router.put(
  '/edit-funnel-status/:funnelId',
  isValidToken(['admin']),
  validateFields(['funnelId'], 'params'),
  validateFields(['statusId'], 'body'),

  funnelController.editFunnelStatus
);

module.exports = router;
