const { Router } = require('express');
const path = require('path');
const swaggerUI = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');
const {
  profileRoutes,
  gamificationsRoutes,
  motivationalPhrasesRoutes,
  microTalksRoutes,
  clientRoutes,
  funnelRoutes,
  tagsRoutes,
} = require('./index.js');

const swaggerSpec = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'TheIdeaInside',
      version: '0.0.',
      description: "Endpoints comienzan con '/api/v1'"
    },
    servers: [
      {
        url: process.env.NODE_ENV != 'production' ? `${process.env.API_URL}/api/v1` : ''
      }
    ]
  },
  apis: [`${path.join(__dirname, '../docs/*.js')}`]
};

const appRoutes = (app) => {
  const router = Router();
  app.use('/api/v1', router);
  router.use('/profile', profileRoutes);
  router.use('/client', clientRoutes);
  router.use('/gamification', gamificationsRoutes);
  router.use('/phrases', motivationalPhrasesRoutes);
  router.use('/microTalks', microTalksRoutes);
  router.use('/tags', tagsRoutes);
  router.use('/funnel', funnelRoutes);
  router.use('/doc', swaggerUI.serve, swaggerUI.setup(swaggerJsDoc(swaggerSpec)));
  router.get('/health', (req, res) => {
    res.json({ ok: true, msg: 'Api Online' });
  });
};

module.exports = appRoutes;
