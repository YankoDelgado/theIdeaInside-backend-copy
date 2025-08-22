const bcrypt = require('bcrypt');
const ProfileModel = require('../models/profile/ProfileModel.js');
const {
  generateInvitationalToken,
  sendAdminInvitation,
  sendRecoveryPassword,
  notificationPasswordReset
} = require('../utils/sendMails.js');
const RoleModel = require('../models/profile/RoleModel.js');
const ProfileStatusModel = require('../models/profile/ProfileStatusModel.js');
const { validateParams } = require('../utils/index.js');
const { generateToken, generateTemporaryToken } = require('../middlewares/jwtHandler.js');
const ProfileInvitationsModel = require('../models/profile/ProfileInvitationsModel.js');

class ProfileServices {
  async fetchAllInternalProfiles() {
    try {
      const profiles = await ProfileModel.findAll({
        where: { roleId: 1 },
        include: [
          { model: RoleModel, as: 'role' },
          { model: ProfileStatusModel, as: 'status' }
        ]
      });
      return profiles.map((item) => ({
        id: item.id,
        name: item.name,
        email: item.email,
        role: item.role.name,
        status: item.status.name
      }));
    } catch (error) {
      throw error;
    }
  }

  async fetchAllAdminInvitations() {
    try {
      const invitations = await ProfileInvitationsModel.findAll({ where: { isAdmin: true } });
      return invitations.map((item) => ({
        id: item.id,
        name: item.name,
        email: item.email,
        sentAt: item.sentAt,
        expiresAt: item.expiresAt
      }));
    } catch (error) {
      throw error;
    }
  }

  async fetchAllUsersInvitations() {
    try {
      const invitations = await ProfileInvitationsModel.findAll({ where: { isAdmin: false } });
      return invitations.map((item) => ({
        id: item.id,
        name: item.name,
        email: item.email,
        sentAt: item.sentAt,
        expiresAt: item.expiresAt
      }));
    } catch (error) {
      throw error;
    }
  }

  async authenticateLocalProfile(email, password) {
    const existingProfile = await ProfileModel.findOne({ where: { email } });

    if (!existingProfile) throw new Error('Correo no registrado');

    if (existingProfile.statusId == 2) throw new Error('Cuenta bloqueada');

    const passwordMatch = await bcrypt.compare(password, existingProfile.password);
    if (!passwordMatch) {
      throw new Error('Credenciales incorrectas');
    }

    const token = await generateToken(
      existingProfile.id,
      existingProfile.name,
      existingProfile.email,
      existingProfile.roleId
    );

    return token;
  }

  async validateAdminInvitationToken(token) {
    const existingForm = await ProfileInvitationsModel.findOne({ where: { token, isAdmin: true } });

    if (!existingForm) throw new Error('Formulario no válido');

    return 'Válido';
  }

  async initiatePasswordRecovery(email) {
    const existingProfile = await ProfileModel.findOne({ where: { email } });
    if (!existingProfile) throw new Error('Correo no registrado');
    try {
      const newToken = await generateTemporaryToken(existingProfile.name, existingProfile.email);
      await sendRecoveryPassword(email, newToken, existingProfile.name);
      return 'Correo enviado';
    } catch (error) {
      throw error;
    }
  }

  async registerAdminWithInvitation(name, email, password, token) {
    const existingProfile = await ProfileModel.findOne({ where: { email } });

    if (existingProfile) throw new Error('Correo ya utilizado');

    const salt = bcrypt.genSaltSync(10);
    // 🔐 Encriptar la contraseña
    const hashedPassword = await bcrypt.hash(password, salt);

    // Crear el nuevo perfil
    const newProfile = await ProfileModel.create({
      name,
      email,
      password: hashedPassword,
      provider: 'local',
      statusId: 1,
      roleId: 1
    });
    // eliminar invitacion

    const existingForm = await ProfileInvitationsModel.findOne({ where: { token, isAdmin: true } });
    await existingForm.destroy();

    const newToken = await generateToken(newProfile.id, name, email, 1);

    return newToken;
  }

  async updateAdminDetails(id, name, email, status) {
    const existingProfile = await ProfileModel.findOne({ where: { id } });
    if (!existingProfile) throw new Error('Perfil no encotrado');

    if (!validateParams.isValidEmail(email)) throw new Error('Correo inválido');

    try {
      if (status === 'Activo') {
        existingProfile.statusId = 1;
      } else if (status === 'Inactivo') {
        existingProfile.statusId = 2;
      } else {
        existingProfile.statusId = 3;
      }
      existingProfile.email = email;
      existingProfile.name = name;

      await existingProfile.save();

      return existingProfile;
    } catch (error) {
      throw error;
    }
  }

  async changeProfilePassword(email, password) {
    const existingProfile = await ProfileModel.findOne({ where: { email } });
    if (!existingProfile) throw new Error('Perfil no encotrado');
    if (!validateParams.isValidEmail(email)) throw new Error('Correo inválido');

    const salt = bcrypt.genSaltSync(10);
    // 🔐 Encriptar la contraseña
    const hashedPassword = await bcrypt.hash(password, salt);

    try {
      existingProfile.email = email;
      existingProfile.password = hashedPassword;

      await existingProfile.save();

      await notificationPasswordReset(existingProfile.email, existingProfile.name);

      return existingProfile;
    } catch (error) {
      throw error;
    }
  }

  async createOrResendAdminInvitation(resend, name, email) {
    if (!validateParams.isValidEmail(email)) throw new Error('Correo inválido');
    const validation = validateParams.validateFormData(name);
    if (!validation.valid) throw new Error(`${validation.error}`);

    try {
      const existingProfile = await ProfileModel.findOne({ where: { email } });

      if (!resend) {
        if (existingProfile) throw new Error('El correo ya se encuentra registrado');

        const existingInvitation = await ProfileInvitationsModel.findOne({ where: { email } });
        if (existingInvitation) throw new Error('Ya se ha enviado una invitación a este correo');
      }

      const token = await generateInvitationalToken(email, name);
      const now = new Date();
      const expiresAt = new Date(now);
      expiresAt.setDate(now.getDate() + 7);

      let newInvitation;

      if (!resend) {
        newInvitation = await ProfileInvitationsModel.create({
          name,
          email,
          token,
          isAdmin: true,
          sentAt: now,
          expiresAt
        });
      } else {
        const invitation = await ProfileInvitationsModel.findOne({ where: { email } });
        if (!invitation) throw new Error('No se encontró una invitación previa para reenviar');

        await invitation.update({
          token,
          sentAt: now,
          expiresAt
        });

        newInvitation = invitation;
      }

      await sendAdminInvitation(email, token, name);

      return newInvitation;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = ProfileServices;
