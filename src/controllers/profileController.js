const ProfileServices = require('../services/profileServices.js');

const { http } = require('../utils/index');

const services = new ProfileServices();

async function getInternalProfiles(req, res, next) {
  try {
    const profiles = await services.fetchAllInternalProfiles();
    if (profiles.length === 0) {
      return http.sendOk(res, `No se encontraron perfiles`, profiles);
    } else {
      return http.sendOk(res, `${profiles.length} perfiles Encontrados`, profiles);
    }
  } catch (error) {
    next(error);
  }
}

async function getAdminInvitations(req, res, next) {
  try {
    const invitations = await services.fetchAllAdminInvitations();
    if (invitations.length === 0) {
      return http.sendOk(res, `No se encontraron invitaciones`, invitations);
    } else {
      return http.sendOk(res, `${invitations.length} invitaciones Encontradas`, invitations);
    }
  } catch (error) {
    next(error);
  }
}

async function getUsersInvitations(req, res, next) {
  try {
    const invitations = await services.fetchAllUsersInvitations();
    if (invitations.length === 0) {
      return http.sendOk(res, `No se encontraron invitaciones`, invitations);
    } else {
      return http.sendOk(res, `${invitations.length} invitaciones Encontradas`, invitations);
    }
  } catch (error) {
    next(error);
  }
}

async function sendInvitationToAdmin(req, res, next) {
  try {
    
    const { resend, name, email } = req.body;
    if (!email || !name) {
      return http.badRequest(res, `Correo o nombre faltante`);
    }

    const profile = await services.createOrResendAdminInvitation(resend, name, email);
    if (!profile) {
      return http.badRequest(res, `No se pudo enviar la invitacion`);
    } else {
      return http.sendOk(res, 'Invitacion enviada correctamente', profile);
    }

  } catch (error) {
    next(error);
  }
}

async function updateAdmin(req, res, next) {
  try {
    
    const { name, email, status } = req.body;
    const { id } = req.params;

    if (!email || !name || !status) {
      return http.badRequest(res, `Faltan datos`);
    }

    const profile = await services.updateAdminDetails(id, name, email, status);
    if (!profile) {
      return http.badRequest(res, `Error al editar el administrador`);
    } else {
      return http.sendOk(res, 'Administrador editado correctamente', profile);
    }
  } catch (error) {
    next(error);
  }
}

async function updateProfilePassword(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return http.badRequest(res, `Faltan datos`);
    }

    const profile = await services.changeProfilePassword(email, password);
    if (!profile) {
      return http.badRequest(res, `Error al editar el Contrasena`);
    } else {
      return http.sendOk(res, 'Contrasena editada correctamente', profile);
    }
  } catch (error) {
    next(error);
  }
}

async function createAdmin(req, res, next) {
  try {
    const { name, email, password, token } = req.body;

    if (!email || !password || !name) {
      return http.badRequest(res, `Faltan datos`);
    }

    const newToken = await services.registerAdminWithInvitation(name, email, password, token);
    if (!newToken) {
      return http.badRequest(res, `No se pudo generar administrador`);
    } else {
      return http.sendOk(res, 'Administrador generado correctamente', newToken);
    }
  } catch (error) {
    next(error);
  }
}

async function startPasswordRecovery(req, res, next) {
  try {
    const { email } = req.body;

    if (!email) {
      return http.badRequest(res, `Faltan datos`);
    }

    const newToken = await services.initiatePasswordRecovery(email);
    if (!newToken) {
      return http.badRequest(res, `No se pudo generar administrador`);
    } else {
      return http.sendOk(res, 'Correo de recuperación enviado correctamente', newToken);
    }
  } catch (error) {
    next(error);
  }
}

async function loginProfile(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return http.badRequest(res, `Correo o contraseña faltante`);
    }

    const profile = await services.authenticateLocalProfile(email, password);
    if (!profile) {
      return http.badRequest(res, `No se pudo iniciar sesión`);
    } else {
      return http.sendOk(res, 'Inicio de sesión exitoso', profile);
    }
  } catch (error) {
    next(error);
  }
}

async function validateAdminForm(req, res, next) {
  try {
    const { token } = req.body;
    if (!token) {
      return http.badRequest(res, `token faltante`);
    }

    const isValid = await services.validateAdminInvitationToken(token);
    if (!isValid) {
      return http.badRequest(res, `Formulario no válido`);
    } else {
      return http.sendOk(res, 'Formulario válido', isValid);
    }
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getInternalProfiles,
  getAdminInvitations,
  getUsersInvitations,
  sendInvitationToAdmin,
  updateAdmin,
  updateProfilePassword,
  createAdmin,
  startPasswordRecovery,
  loginProfile,
  validateAdminForm
};
