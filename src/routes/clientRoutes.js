const { Router } = require('express');
const { clientController } = require('../controllers/index.js');

const { isValidToken } = require('../middlewares/jwtHandler.js');
const validateFields = require('../middlewares/validateFields.js');

const router = Router();

router.get('/all-clients', isValidToken(['admin']), clientController.getClients);
router.get('/client/:id', isValidToken(['admin']), clientController.getSingleClient);
router.get('/client-users/:id', isValidToken(['admin']), clientController.getClientUsers);

router.post(
  '/create-basic-client',
  validateFields(
    [
      'name',
      'rut',
      'address',
      'position',
      'region',
      'commune',
      'contactName',
      'email',
      'category',
      'plan'
    ],
    'body'
  ),
  isValidToken(['admin']),
  clientController.createClient
);
router.put(
  '/edit-basic-client/:clientId',
  validateFields(
    ['name', 'rut', 'address', 'region', 'commune', 'contactName', 'email', 'category', 'plan'],
    'body'
  ),
  isValidToken(['admin']),
  clientController.editClient
);

module.exports = router;
