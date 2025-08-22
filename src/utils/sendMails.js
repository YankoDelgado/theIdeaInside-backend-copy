const jwt = require('jsonwebtoken');
const sgMail = require('@sendgrid/mail');

const sendAdminInvitation = async (to, token, AdminName) => {
  const appUrl = process.env.APP_URL;
  const url = `${appUrl}/admin-invitation/${token}`;

  const msg = {
    to,
    from: {
      email: 'theideainsidedev@gmail.com',
      name: 'TheIdeaInsideDev'
    },
    templateId: 'd-f79e2690cc9948e9a3cdb2b0838b3894',
    dynamicTemplateData: {
      url,
      AdminName,
      supportMail: 'theideainsidedev@gmail.com'
    }
  };
  try {
    await sgMail.send(msg);
  } catch (error) {
    console.error(error);
  }
};

const sendRecoveryPassword = async (to, token, profileName) => {
  const appUrl = process.env.APP_URL;
  const url = `${appUrl}/auth/recovery/${token}`;

  const msg = {
    to,
    from: {
      email: 'theideainsidedev@gmail.com',
      name: 'TheIdeaInsideDev'
    },
    templateId: 'd-9ba7c7dbe613467687cda6683941af3a',
    dynamicTemplateData: {
      url,
      profileName,
      supportMail: 'theideainsidedev@gmail.com'
    }
  };
  try {
    await sgMail.send(msg);
  } catch (error) {
    console.error(error);
  }
};

const notificationPasswordReset = async (to, profileName) => {
  const appUrl = process.env.APP_URL;
  const url = `${appUrl}/auth/login`;

  const msg = {
    to,
    from: {
      email: 'theideainsidedev@gmail.com',
      name: 'TheIdeaInsideDev'
    },
    templateId: 'd-f936580e55084b5180eecfd91c0adad7',
    dynamicTemplateData: {
      url,
      profileName,
      supportMail: 'theideainsidedev@gmail.com'
    }
  };
  try {
    await sgMail.send(msg);
  } catch (error) {
    console.error(error);
  }
};

const generateInvitationalToken = async (email, name) => {
  return new Promise((resolve, reject) => {
    const payload = { email, name };

    jwt.sign(payload, process.env.SECRET_JWT, { expiresIn: '7d' }, (err, token) => {
      if (err) {
        console.log(err);
        reject(new Error('El token no pudo ser creado'));
      }
      resolve(token);
    });
  });
};

module.exports = {
  sendAdminInvitation,
  generateInvitationalToken,
  sendRecoveryPassword,
  notificationPasswordReset
};
