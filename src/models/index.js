const ProfileModel = require('./profile/ProfileModel.js');
const RoleModel = require('./profile/RoleModel.js');
const ProfileInvitationsModel = require('./profile/ProfileInvitationsModel.js');
const ProfileStatusModel = require('./profile/ProfileStatusModel.js');
// users
const UserModel = require('./users/UsersModel.js');
// clients
const ClientModel = require('./client/ClientModel.js');
// gamification
const GamificationModel = require('./gamification/gamificationModel.js');
// motivationalPhrases
const MotivationalPhrasesModel = require('./motivationalPhrases/motivationalPhrasesModel.js');
// microTalks
const CategoryTalksModel = require('./microTalks/categoryTalksModel.js');
const MicroTalksModel = require('./microTalks/microTalksModel.js');
const MicroTalksLogModel = require('./microTalks/microTalksLog.js');
// usersPoints
const UsersPointsModel = require('./users/usersPointsModel.js');
const FunnelModel = require('./funnel/funnelModel.js');
const FunnelStatusModel = require('./funnel/funnelStatusModel.js');
const FunnelQuestionFieldModel = require('./funnel/funnelQuestionFieldModel.js');
const FunnelQuestionnaireModel = require('./funnel/funnelQuestionnaireModel.js');
const FunnelStageModel = require('./funnel/funnelStageModel.js');
const FunnelReviewFieldModel = require('./funnel/review/funnelReviewFieldModel.js');
const FunnelReviewQuestionnaireModel = require('./funnel/review/funnelReviewQuestionnaireModel.js');
// tagsMicroTalks
const TagsModel = require('./tags/tagsModel.js');
const MicroTalkTagsModel = require('./microTalks/microTalkTagsModel.js');
const TagCategoryClientModel = require('./client/tagCategoryClientModel.js');

function setupModels(sequelize) {
  // --- Initialize ---
  // roles
  RoleModel.initialize(sequelize);
  // profile
  ProfileStatusModel.initialize(sequelize);
  ProfileModel.initialize(sequelize);
  ProfileInvitationsModel.initialize(sequelize);
  // clients
  ClientModel.initialize(sequelize);
  // users
  UserModel.initialize(sequelize);
  // gamification
  GamificationModel.initialize(sequelize);
  // motivationalPhrases
  MotivationalPhrasesModel.initialize(sequelize);
  // microTalks
  CategoryTalksModel.initialize(sequelize);
  MicroTalksModel.initialize(sequelize);
  MicroTalksLogModel.initialize(sequelize);
  // tags
  TagsModel.initialize(sequelize);
  // tagsMicroTalks
  MicroTalkTagsModel.initialize(sequelize);
  TagCategoryClientModel.initialize(sequelize);
  // usersPoints
  UsersPointsModel.initialize(sequelize);

  // funnel
  FunnelModel.initialize(sequelize);
  FunnelStageModel.initialize(sequelize);
  FunnelQuestionnaireModel.initialize(sequelize);
  FunnelQuestionFieldModel.initialize(sequelize);
  FunnelReviewQuestionnaireModel.initialize(sequelize);
  FunnelReviewFieldModel.initialize(sequelize);
  FunnelStatusModel.initialize(sequelize);

  // -------------- associations --------------
  // roles
  RoleModel.associate(sequelize.models);
  // profile
  ProfileStatusModel.associate(sequelize.models);
  ProfileModel.associate(sequelize.models);
  // users
  UserModel.associate(sequelize.models);
  // clients
  ClientModel.associate(sequelize.models);
  // gamification
  GamificationModel.associate(sequelize.models);
  // microTalks
  CategoryTalksModel.associate(sequelize.models);
  MicroTalksModel.associate(sequelize.models);
  MicroTalksLogModel.associate(sequelize.models);
  // tags
  TagsModel.associate(sequelize.models);
  // tagsMicroTalks
  MicroTalkTagsModel.associate(sequelize.models);
  TagCategoryClientModel.associate(sequelize.models);
  // usersPoints
  UsersPointsModel.associate(sequelize.models);
  // funnel
  FunnelModel.associate(sequelize.models);
  FunnelStageModel.associate(sequelize.models);
  FunnelQuestionnaireModel.associate(sequelize.models);
  FunnelQuestionFieldModel.associate(sequelize.models);
  FunnelReviewQuestionnaireModel.associate(sequelize.models);
  FunnelReviewFieldModel.associate(sequelize.models);
  FunnelStatusModel.associate(sequelize.models);
}
module.exports = setupModels;
