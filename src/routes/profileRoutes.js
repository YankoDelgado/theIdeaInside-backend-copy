const { Router } = require('express');
const { profileController } = require('../controllers/index.js');

const validateFields = require('../middlewares/validateFields.js');

const { isValidToken } = require('../middlewares/jwtHandler.js');

const router = Router();

router.get(
  '/all-internal-profiles',
  isValidToken(['admin']),
  profileController.getInternalProfiles
);

router.get(
  '/all-admin-invitations',
  isValidToken(['admin']),
  profileController.getAdminInvitations
);

router.post(
  '/admin-send-invitation',
  validateFields(['name', 'email'], 'body'),
  profileController.sendInvitationToAdmin
);

router.post(
  '/admin-confirm-info',
  validateFields(['name', 'email', 'password', 'token'], 'body'),
  profileController.createAdmin
);

router.post(
  '/recovery-password',
  validateFields(['email'], 'body'),
  profileController.startPasswordRecovery
);

router.post(
  '/sign-with-email-password',
  validateFields(['email', 'password'], 'body'),
  profileController.loginProfile
);

router.post(
  '/is-valid-admin-form',
  validateFields(['token'], 'body'),
  profileController.validateAdminForm
);

router.put(
  '/edit-admin/:id',
  validateFields(['id'], 'params'),
  validateFields(['name', 'email', 'status'], 'body'),
  isValidToken(['admin']),
  profileController.updateAdmin
);

router.put(
  '/update-password',
  validateFields(['email', 'password'], 'body'),
  profileController.updateProfilePassword
);

module.exports = router;
