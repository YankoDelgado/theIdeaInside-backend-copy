const jwt = require('jsonwebtoken');

const generateToken = async (profileId, name, email, roleId) => {
  return new Promise((resolve, reject) => {
    const payload = {
      profileId,
      name,
      email,
      roleId
    };
    jwt.sign(payload, process.env.SECRET_JWT, { expiresIn: '96h' }, (err, token) => {
      if (err) {
        console.log(err);
        reject(new Error('El token no pudo ser creado'));
      } else {
        resolve(token);
      }
    });
  });
};

const generateClientAdminToken = async (profileId, name, email, roleId, clientId, isContact) => {
  return new Promise((resolve, reject) => {
    const payload = {
      profileId,
      name,
      email,
      roleId,
      clientId,
      isContact
    };
    jwt.sign(payload, process.env.SECRET_JWT, { expiresIn: '96h' }, (err, token) => {
      if (err) {
        console.log(err);
        reject(new Error('El token no pudo ser creado'));
      } else {
        resolve(token);
      }
    });
  });
};

const generateTemporaryToken = async (name, email) => {
  return new Promise((resolve, reject) => {
    const payload = {
      email,
      name
    };
    jwt.sign(payload, process.env.SECRET_JWT, { expiresIn: '15m' }, (err, token) => {
      if (err) {
        console.log(err);
        reject(new Error('El token no pudo ser creado'));
      } else {
        resolve(token);
      }
    });
  });
};

const isValidToken = (requiredRoles) => async (req, res, next) => {
  try {
    const roles = [{ id: 1, name: 'admin' }];

    const token = req.headers.authorization && req.headers.authorization.split(' ')[1];
    if (!token) {
      return res.status(401).json({ ok: false, msg: 'Falta el token' });
    }

    const decoded = jwt.verify(token, process.env.SECRET_JWT);

    // Buscar el nombre del rol correspondiente al id
    const profileRole = roles.find((r) => r.id === decoded.roleId)?.name;

    if (!profileRole) {
      return res.status(403).json({ ok: false, msg: 'Rol no reconocido' });
    }

    const hasPermission = requiredRoles.includes(profileRole);
    if (!hasPermission) {
      return res.status(401).json({ ok: false, msg: 'Acceso no autorizado' });
    }

    req.profileRole = profileRole; // puedes guardar el nombre en lugar del id si lo prefieres
    req.profileId = decoded.profileId; // también útil si lo necesitas luego
    next();
  } catch (error) {
    return res.status(401).json({ ok: false, msg: 'Token Inválido' });
  }
};

module.exports = { generateToken, isValidToken, generateTemporaryToken, generateClientAdminToken };
