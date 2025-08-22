const { Op } = require('sequelize');
const { generateClientAdminToken } = require('../middlewares/jwtHandler.js');
const ClientModel = require('../models/client/ClientModel.js');
const ProfileInvitationsModel = require('../models/profile/ProfileInvitationsModel.js');
const ProfileModel = require('../models/profile/ProfileModel.js');
const UserModel = require('../models/users/UsersModel.js');
const RoleModel = require('../models/profile/RoleModel.js');
const ProfileStatusModel = require('../models/profile/ProfileStatusModel.js');
const TagsModel = require('../models/tags/tagsModel.js');
const TagCategoryClientModel = require('../models/client/tagCategoryClientModel.js');

class ClientServices {
  async fetchAllClients() {
    try {
      const clients = await ClientModel.findAll({
        include: [
          {
            model: UserModel,
            as: 'users',
            where: { isClientAdmin: true },
            include: [
              {
                model: ProfileModel,
                as: 'profile'
              }
            ]
          },
          {
            model: TagCategoryClientModel,
            as: 'tagCategoryClient',
            include: [
              {
                model: TagsModel,
                as: 'tags'
              }
            ]
          }
        ]
      });

      return clients.map((item) => {
        let planLabel = '';
        if (item.plan1 && item.plan2) {
          planLabel = 'Cultura Organizacional y Gestión de la Innovación';
        } else if (item.plan1) {
          planLabel = 'Cultura Organizacional';
        } else if (item.plan2) {
          planLabel = 'Gestión de la Innovación';
        } else {
          planLabel = 'Sin plan';
        }

        return {
          id: item.id,
          name: item.name,
          plan: planLabel,
          category: item.tagCategoryClient[0]?.tags.name || null,
          status: item.status ? 'Activo' : 'Inactivo',
          contactName: item.users[0]?.profile?.name || null
        };
      });
    } catch (error) {
      throw error;
    }
  }
  async fetchSingleClient(id) {
    try {
      const client = await ClientModel.findByPk(id, {
        include: [
          {
            model: UserModel,
            as: 'users',
            where: { isClientAdmin: true },
            include: [
              {
                model: ProfileModel,
                as: 'profile'
              }
            ]
          },
          {
            model: TagCategoryClientModel,
            as: 'tagCategoryClient',
            include: [
              {
                model: TagsModel,
                as: 'tags'
              }
            ]
          }
        ]
      });

      return {
        id: client.id,
        name: client.name,
        plan1: client.plan1,
        plan2: client.plan2,
        rut: client.rut,
        region: client.region,
        commune: client.commune,
        address: client.address,
        category: client.tagCategoryClient[0]?.tags.name || null,
        status: client.status ? 'Activo' : 'Inactivo',
        contactName: client.users[0]?.profile?.name || null,
        contactEmail: client.users[0]?.profile?.email || null,
        contactPosition: client.users[0]?.profile?.position || null
      };
    } catch (error) {
      throw error;
    }
  }
  async fetchClientUsers(id) {
    try {
      const client = await ClientModel.findByPk(id, {
        include: [
          {
            model: UserModel,
            as: 'users',
            include: [
              {
                model: ProfileModel,
                as: 'profile',
                include: [
                  { model: RoleModel, as: 'role' },
                  { model: ProfileStatusModel, as: 'status' }
                ]
              }
            ]
          }
        ]
      });

      if (!client) throw new Error('Cliente no encontrado');

      return {
        id: client.id,
        name: client.name,
        users: client.users.map((user) => ({
          id: user.id,
          profileId: user.profileId,
          name: user.profile?.name || '',
          email: user.profile?.email || '',
          role: user.isClientAdmin ? 'Admin Cliente' : 'Colaborador',
          status: user.profile?.status?.name || ''
        }))
      };
    } catch (error) {
      throw error;
    }
  }

  async registerClientWithBasicData(
    name,
    rut,
    address,
    region,
    position,
    commune,
    contactName,
    email,
    category,
    plan
  ) {
    try {
      const existingProfile = await ProfileModel.findOne({ where: { email } });
      if (existingProfile) throw new Error('Correo ya utilizado');

      // inicializamos
      let plan1 = false;
      let plan2 = false;

      if (plan === 1) {
        plan1 = true;
      } else if (plan === 2) {
        plan2 = true;
      } else if (plan === 3) {
        plan1 = true;
        plan2 = true;
      }

      const newClient = await ClientModel.create({
        name,
        rut,
        address,
        region,
        commune,
        plan1,
        plan2,
        plan
      });

      // crear contacto
      const contactProfile = await ProfileModel.create({
        name: contactName,
        email,
        position,
        provider: 'local',
        statusId: 1,
        roleId: 2
      });

      // crear su cuenta de usuario
      await UserModel.create({
        profileId: contactProfile.id,
        clientId: newClient.id,
        isClientAdmin: true
      });

      const token = await generateClientAdminToken(
        contactProfile.id,
        contactName,
        email,
        2,
        newClient.id,
        true
      );
      const now = new Date();
      const expiresAt = new Date(now);
      expiresAt.setDate(now.getDate() + 7);

      // crear invitacion
      await ProfileInvitationsModel.create({
        name: contactName,
        email,
        token,
        isAdmin: false,
        sentAt: now,
        expiresAt
      });

      if (category.length > 0) {
        const existingTags = await TagsModel.findAll({
          where: { type: 'category' }
        });

        const existingNames = existingTags.map((tag) => tag.name);

        for (const catName of category) {
          let tag;

          if (!existingNames.includes(catName)) {
            tag = await TagsModel.create({
              name: catName,
              type: 'category'
            });
          } else {
            tag = existingTags.find((t) => t.name === catName);
          }

          // 👇 Aquí creamos la relación cliente - categoría
          await TagCategoryClientModel.create({
            tagId: tag.id,
            clientId: newClient.id
          });
        }
      }

      return {
        id: newClient.id,
        name: newClient.name,
        rut: newClient.rut,
        address: newClient.address,
        region: newClient.region,
        commune: newClient.commune,
        contact: {
          name: contactProfile.contactName,
          email: contactProfile.email
        }
      };
    } catch (error) {
      throw error;
    }
  }
  async updateClientBasicData(
    clientId,
    name,
    rut,
    address,
    position,
    region,
    commune,
    contactName,
    email,
    category,
    plan
  ) {
    try {
      // Buscar cliente existente
      const existingClient = await ClientModel.findByPk(clientId, {
        include: [
          {
            model: UserModel,
            as: 'users',
            where: { isClientAdmin: true },
            include: [
              {
                model: ProfileModel,
                as: 'profile'
              }
            ]
          }
        ]
      });
      if (!existingClient) throw new Error('Cliente no encontrado');

      // Validar que el email no esté en uso por otro profile
      const existingProfile = await ProfileModel.findOne({
        where: { email, id: { [Op.ne]: existingClient.users[0].profile.id } }
      });
      if (existingProfile) throw new Error('Correo ya utilizado');

      // Inicializar planes
      let plan1 = false;
      let plan2 = false;
      if (plan === 1) plan1 = true;
      else if (plan === 2) plan2 = true;
      else if (plan === 3) (plan1 = true), (plan2 = true);

      // Actualizar cliente
      await existingClient.update({
        name,
        rut,
        address,
        region,
        commune,
        plan1,
        plan2
      });

      // Actualizar contacto
      const contactProfile = existingClient.users[0].profile;
      if (contactProfile) {
        await contactProfile.update({
          name: contactName,
          email,
          position
        });
      }

      if (category.length > 0) {
        // 🔹 Paso 1: eliminar relaciones previas del cliente
        await TagCategoryClientModel.destroy({
          where: { clientId: existingClient.id }
        });

        // 🔹 Paso 2: buscar tags existentes
        const existingTags = await TagsModel.findAll({
          where: { type: 'category' }
        });

        const existingNames = existingTags.map((tag) => tag.name);

        for (const catName of category) {
          let tag;

          if (!existingNames.includes(catName)) {
            // crear el tag si no existe
            tag = await TagsModel.create({
              name: catName,
              type: 'category'
            });
          } else {
            // obtener tag existente
            tag = existingTags.find((t) => t.name === catName);
          }

          // 🔹 Paso 3: volver a vincular cliente con cada categoría
          await TagCategoryClientModel.create({
            tagId: tag.id,
            clientId: existingClient.id
          });
        }
      }

      return {
        id: existingClient.id,
        name: existingClient.name,
        rut: existingClient.rut,
        address: existingClient.address,
        region: existingClient.region,
        commune: existingClient.commune,
        contact: {
          name: contactProfile.name,
          email: contactProfile.email
        }
      };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = ClientServices;
