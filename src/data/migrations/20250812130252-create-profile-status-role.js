'use strict';
// const AdminInvitation = require('../../models/admin/AdminInvitation.js');
const Role = require('../../models/profile/RoleModel.js');
const ProfileModel = require('../../models/profile/ProfileModel.js');
const ProfileStatusModel = require('../../models/profile/ProfileStatusModel.js');
const ProfileInvitationsModel = require('../../models/profile/ProfileInvitationsModel.js');
// client
const ClientModel = require('../../models/client/ClientModel.js');
// users
const UserModel = require('../../models/users/UsersModel.js');

module.exports = {
  async up(queryInterface, Sequelize) {
    // roles
    
    await queryInterface.createTable('roles', Role.RoleSchema, {
      ifNotExists: true
    });

    // invitation
    await queryInterface.createTable(
      'profileInvitation',
      ProfileInvitationsModel.ProfileInvitationsSchema,
      {
        ifNotExists: true
      }
    );
    // profiles
    await queryInterface.createTable('profileStatus', ProfileStatusModel.StatusSchema, {
      ifNotExists: true
    });
    await queryInterface.createTable('profiles', ProfileModel.ProfileSchema, { ifNotExists: true });
    // client
    await queryInterface.createTable('clients', ClientModel.ClientSchema, { ifNotExists: true });
    // users
    await queryInterface.createTable('users', UserModel.UserSchema, { ifNotExists: true });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('roles');
    await queryInterface.dropTable('profileInvitation');
    await queryInterface.dropTable('profileStatus');
    await queryInterface.dropTable('profiles');
    await queryInterface.dropTable('clients');
    await queryInterface.dropTable('users');
  }
};
