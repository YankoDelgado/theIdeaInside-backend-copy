const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const DatabaseInitializer = require('./data/index.js');
const appRoutes = require('../src/routes/appRoutes.js');
const sgMail = require('@sendgrid/mail');
const { boomErrorHandler, logError, handleError } = require('./middlewares/ErrorHandler.js');
class Server {
  constructor() {
    this.app = express();
    this.port = process.env.PORT || '5001';
    this.dbConnection();
    this.middleware();
    this.routes();
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
  }

  routes() {
    appRoutes(this.app);
    this.handleErrors();
  }

  middleware() {
    this.app.use(
      cors({
        origin: process.env.APP_URL || 'http://localhost:3000', // ✅ frontend URL
        credentials: true
      })
    );
    this.app.use(bodyParser.json({ limit: '30mb' }));
  }

  dbConnection() {
    try {
      const db = new DatabaseInitializer();
      db.initializeDatabase();
    } catch (error) {
      throw new Error(error);
    }
  }

  handleErrors() {
    // Manejo de errores
    this.app.use(logError);
    this.app.use(boomErrorHandler);
    this.app.use(handleError);
  }

  init() {
    this.app.listen(this.port, () => {
      console.log(`Server on port ${this.port}`);
    });
  }
}

module.exports = Server;
