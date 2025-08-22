const ClientModel = require('../models/client/ClientModel.js');
const FunnelModel = require('../models/funnel/funnelModel.js');
const FunnelQuestionFieldModel = require('../models/funnel/funnelQuestionFieldModel.js');
const FunnelQuestionnaireModel = require('../models/funnel/funnelQuestionnaireModel.js');
const FunnelStageModel = require('../models/funnel/funnelStageModel.js');
const FunnelStatusModel = require('../models/funnel/funnelStatusModel.js');
const FunnelReviewFieldModel = require('../models/funnel/review/funnelReviewFieldModel.js');
const FunnelReviewQuestionnaireModel = require('../models/funnel/review/funnelReviewQuestionnaireModel.js');

class FunnelServices {
  async fetchClientFunnel(clientId) {
    const client = await ClientModel.findByPk(clientId);
    if (!client) throw new Error('Cliente no encontrado');

    if (!client.funnelId) {
      return null;
    }

    const funnel = await FunnelModel.findByPk(client.funnelId, {
      include: [
        { model: FunnelStageModel, as: 'stages' },
        { model: FunnelStatusModel, as: 'status' }
      ]
    });
    if (!funnel) {
      throw new Error('Funnel no encontrado');
    }

    return {
      id: funnel.id,
      name: funnel.name,
      status: funnel.status.name,
      createdAt: funnel.createdAt,
      updatedAt: funnel.updatedAt,
      stages: funnel.stages.map((stage) => ({
        id: stage.id,
        name: stage.name,
        orderIndex: stage.orderIndex
      }))
    };
  }

  async fetchAllBasicFunnel() {
    const funnels = await FunnelModel.findAll({
      include: [
        { model: FunnelStageModel, as: 'stages' },
        { model: FunnelStatusModel, as: 'status' }
      ]
    });
    if (!funnels) {
      throw new Error('Funnels no encontrado');
    }

    return funnels.map((funnel) => {
      return {
        id: funnel.id,
        name: funnel.name,
        status: funnel.status.name,
        createdAt: funnel.createdAt,
        updatedAt: funnel.updatedAt,
        stages: funnel.stages.length
      };
    });
  }
  async fetchAllBasicNameFunnel(funnelId) {
    const funnel = await FunnelModel.findByPk(funnelId);
    if (!funnel) {
      throw new Error('Funnel no encontrado');
    }

    return {
      id: funnel.id,
      name: funnel.name
    };
  }

  async fetchFunnelClients() {
    try {
      const clients = await ClientModel.findAll({
        include: [
          {
            model: FunnelModel,
            as: 'funnel'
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
          funnelId: item.funnel?.id || null,
          funnel: item.funnel?.name || null,
          status: item.status ? 'Activo' : 'Inactivo'
        };
      });
    } catch (error) {
      throw error;
    }
  }
  async assignClientFunnel(clientId, funnelId) {
    try {
      const client = await ClientModel.findByPk(clientId);

      if (!client) {
        throw new Error(`Cliente con id ${clientId} no encontrado`);
      }

      // Asigna el funnelId
      client.funnelId = funnelId;
      await client.save();

      // Devuelve cliente actualizado junto con funnel
      const updatedClient = await ClientModel.findByPk(clientId, {
        include: [
          {
            model: FunnelModel,
            as: 'funnel'
          }
        ]
      });

      return {
        id: updatedClient.id,
        name: updatedClient.name,
        funnel: updatedClient.funnel,
        status: updatedClient.status ? 'Activo' : 'Inactivo'
      };
    } catch (error) {
      throw error;
    }
  }

  async fetchStage(funnelId, stageOrder) {
    const stage = await FunnelStageModel.findOne({
      where: { funnelId, orderIndex: stageOrder },
      include: [
        {
          model: FunnelQuestionnaireModel,
          as: 'questionnaire',
          include: [
            {
              model: FunnelQuestionFieldModel,
              as: 'fields'
            }
          ]
        },
        {
          model: FunnelReviewQuestionnaireModel,
          as: 'reviewQuestionnaire',
          include: [
            {
              model: FunnelReviewFieldModel,
              as: 'fields'
            }
          ]
        }
      ]
    });

    if (!stage) {
      throw new Error('Etapa no encontrada');
    }

    return {
      id: stage.id,
      name: stage.name,
      funnelId: stage.funnelId,
      orderIndex: stage.orderIndex,
      approvalRecommendation: stage.approvalRecommendation,
      questionnaire: stage.questionnaire
        ? {
            id: stage.questionnaire.id,
            funnelStageId: stage.questionnaire.funnelStageId,
            fields: stage.questionnaire.fields
              .map((f) => ({
                id: f.id,
                funnelQuestionnaireId: f.funnelQuestionnaireId,
                label: f.label,
                fieldType: f.fieldType,
                options: f.options ? JSON.parse(f.options) : [],
                orderIndex: f.orderIndex
              }))
              .sort((a, b) => a.orderIndex - b.orderIndex)
          }
        : null,
      reviewQuestionnaire: stage.reviewQuestionnaire
        ? {
            id: stage.reviewQuestionnaire.id,
            funnelStageId: stage.reviewQuestionnaire.funnelStageId,
            fields: stage.reviewQuestionnaire.fields
              .map((f) => ({
                id: f.id,
                funnelReviewQuestionnaireId: f.funnelReviewQuestionnaireId,
                label: f.label,
                fieldType: f.fieldType,
                options: f.options ? JSON.parse(f.options) : [],
                orderIndex: f.orderIndex
              }))
              .sort((a, b) => a.orderIndex - b.orderIndex)
          }
        : null
    };
  }
  async fetchBasicFunnel(id) {
    const funnel = await FunnelModel.findByPk(id, {
      include: [{ model: FunnelStageModel, as: 'stages' }]
    });
    if (!funnel) {
      throw new Error('Funnel no encontrado');
    }
    const lastStage =
      funnel.stages.length > 0 ? Math.max(...funnel.stages.map((s) => s.orderIndex)) : 0;

    return {
      id: funnel.id,
      name: funnel.name,
      lastStage: lastStage + 1,
      stages: funnel.stages.map((stage) => ({
        id: stage.id,
        name: stage.name,
        orderIndex: stage.orderIndex
      }))
    };
  }
  async postBasicFunnel(name) {
    try {
      if (!name) {
        throw new Error('Nombre no válido');
      }

      const existingFunnel = await FunnelModel.findOne({ where: { name } });
      if (existingFunnel) {
        throw new Error('Nombre funnel ya utilizado');
      }

      // 1️⃣ Crear funnel
      const funnel = await FunnelModel.create({
        name,
        statusId: 2
      });

      // 2️⃣ Crear stage por defecto
      const stage = await FunnelStageModel.create({
        name: 'Etapa 0',
        orderIndex: 0,
        funnelId: funnel.id
      });

      // 3️⃣ Crear cuestionario con 3 preguntas
      const questionnaire = await FunnelQuestionnaireModel.create({
        funnelStageId: stage.id
      });

      const defaultFields = [
        { label: 'Nombre del Proyecto', fieldType: 'text', orderIndex: 0 },
        { label: 'Descripción del Proyecto', fieldType: 'textarea', orderIndex: 1 },
        { label: 'Objetivo del Proyecto', fieldType: 'textarea', orderIndex: 2 }
      ];

      await Promise.all(
        defaultFields.map((item) =>
          FunnelQuestionFieldModel.create({
            label: item.label,
            fieldType: item.fieldType,
            options: null,
            orderIndex: item.orderIndex,
            funnelQuestionnaireId: questionnaire.id
          })
        )
      );

      // 4️⃣ Crear reviewQuestionnaire con 1 campo
      const reviewQuestionnaire = await FunnelReviewQuestionnaireModel.create({
        funnelStageId: stage.id
      });

      await FunnelReviewFieldModel.create({
        label: 'Observaciones de la Etapa',
        fieldType: 'textarea',
        options: null,
        orderIndex: 0,
        funnelReviewQuestionnaireId: reviewQuestionnaire.id
      });

      return {
        id: funnel.id,
        name: funnel.name,
        createdAt: funnel.createdAt,
        status: funnel.statusId,
        defaultStage: stage.id
      };
    } catch (error) {
      throw error;
    }
  }
  async postSingleStage(funnelId, stage, fields, reviewFields) {
    try {
      const { name, orderIndex, approvalRecommendation } = stage;

      if (!name || orderIndex === undefined) {
        throw new Error('Faltan campos name o orderIndex necesarios');
      }
      if (!fields || fields.length === 0) {
        throw new Error('Campos de etapa faltantes');
      }

      const funnel = await FunnelModel.findByPk(funnelId);
      if (!funnel) {
        throw new Error('Funnel no encontrado');
      }

      // Crear stage
      const createdStage = await FunnelStageModel.create({
        name,
        orderIndex,
        approvalRecommendation: approvalRecommendation || null,
        funnelId
      });

      if (!createdStage) {
        throw new Error('Stage no válido');
      }

      // Crear questionnaire
      const questionnaire = await FunnelQuestionnaireModel.create({
        funnelStageId: createdStage.id
      });

      // Crear fields
      const createdFields = await Promise.all(
        fields.map((item) =>
          FunnelQuestionFieldModel.create({
            label: item.label,
            fieldType: item.fieldType,
            options: item.options ? JSON.stringify(item.options) : null,
            orderIndex: item.orderIndex,
            funnelQuestionnaireId: questionnaire.id
          })
        )
      );

      // Crear reviewQuestionnaire
      const reviewQuestionnaire = await FunnelReviewQuestionnaireModel.create({
        funnelStageId: createdStage.id
      });

      const createdReviewFields = reviewFields?.length
        ? await Promise.all(
            reviewFields.map((item) =>
              FunnelReviewFieldModel.create({
                label: item.label,
                fieldType: item.fieldType,
                options: item.options ? JSON.stringify(item.options) : null,
                orderIndex: item.orderIndex,
                funnelReviewQuestionnaireId: reviewQuestionnaire.id
              })
            )
          )
        : [];

      return {
        stage: createdStage,
        questionnaire,
        fields: createdFields,
        reviewQuestionnaire,
        reviewFields: createdReviewFields
      };
    } catch (error) {
      throw error;
    }
  }
  async putSingleStage(funnelId, stageId, stage, fields, reviewFields) {
    try {
      const { name, orderIndex, approvalRecommendation } = stage;

      const funnel = await FunnelModel.findByPk(funnelId);
      if (!funnel) {
        throw new Error('Funnel no encontrado');
      }

      const existingStage = await FunnelStageModel.findByPk(stageId);
      if (!existingStage) {
        throw new Error('Stage no encontrado');
      }

      // Actualizar stage
      await existingStage.update({
        name,
        orderIndex,
        approvalRecommendation: approvalRecommendation || null
      });

      // Buscar cuestionarios
      let questionnaire = await FunnelQuestionnaireModel.findOne({
        where: { funnelStageId: existingStage.id }
      });
      if (!questionnaire) {
        questionnaire = await FunnelQuestionnaireModel.create({
          funnelStageId: existingStage.id
        });
      }

      let reviewQuestionnaire = await FunnelReviewQuestionnaireModel.findOne({
        where: { funnelStageId: existingStage.id }
      });
      if (!reviewQuestionnaire) {
        reviewQuestionnaire = await FunnelReviewQuestionnaireModel.create({
          funnelStageId: existingStage.id
        });
      }

      // Limpiar y volver a insertar fields
      await FunnelQuestionFieldModel.destroy({
        where: { funnelQuestionnaireId: questionnaire.id }
      });
      const updatedFields = await Promise.all(
        fields.map((item) =>
          FunnelQuestionFieldModel.create({
            label: item.label,
            fieldType: item.fieldType,
            options: item.options ? JSON.stringify(item.options) : null,
            orderIndex: item.orderIndex,
            funnelQuestionnaireId: questionnaire.id
          })
        )
      );

      // Limpiar y volver a insertar reviewFields
      await FunnelReviewFieldModel.destroy({
        where: { funnelReviewQuestionnaireId: reviewQuestionnaire.id }
      });
      const updatedReviewFields = reviewFields?.length
        ? await Promise.all(
            reviewFields.map((item) =>
              FunnelReviewFieldModel.create({
                label: item.label,
                fieldType: item.fieldType,
                options: item.options ? JSON.stringify(item.options) : null,
                orderIndex: item.orderIndex,
                funnelReviewQuestionnaireId: reviewQuestionnaire.id
              })
            )
          )
        : [];

      return {
        stage: existingStage,
        questionnaire,
        fields: updatedFields,
        reviewQuestionnaire,
        reviewFields: updatedReviewFields
      };
    } catch (error) {
      throw error;
    }
  }
  // dentro de FunnelServices.js

  async putFunnelStages(funnelId, stages, statusId) {
    try {
      // 1️⃣ Buscar funnel
      const funnel = await FunnelModel.findByPk(funnelId);
      if (!funnel) {
        throw new Error('Funnel no encontrado');
      }

      // 2️⃣ Buscar status
      const status = await FunnelStatusModel.findByPk(statusId);
      if (!status) {
        throw new Error(`StatusId "${statusId}" no válido`);
      }

      // 3️⃣ Obtener stages actuales del funnel
      const currentStages = await FunnelStageModel.findAll({
        where: { funnelId }
      });
      const currentIds = currentStages.map((s) => s.id);
      const incomingIds = stages.map((s) => s.id);

      // 4️⃣ Detectar y eliminar las que ya no vienen en la request
      const stagesToDelete = currentIds.filter((id) => !incomingIds.includes(id));
      if (stagesToDelete.length > 0) {
        await FunnelStageModel.destroy({
          where: { id: stagesToDelete, funnelId }
        });
      }

      // 5️⃣ Actualizar el orden de las stages que sí permanecen
      await Promise.all(
        stages.map((s, idx) =>
          FunnelStageModel.update({ orderIndex: idx }, { where: { id: s.id, funnelId } })
        )
      );

      // 6️⃣ Actualizar estado del funnel
      funnel.statusId = status.id;
      funnel.updatedAt = new Date();
      await funnel.save();

      // 7️⃣ Retornar funnel actualizado con stages ordenados
      const updatedStages = await FunnelStageModel.findAll({
        where: { funnelId },
        order: [['orderIndex', 'ASC']]
      });

      return {
        id: funnel.id,
        name: funnel.name,
        status: status.name,
        stages: updatedStages.map((st) => ({
          id: st.id,
          name: st.name,
          orderIndex: st.orderIndex
        }))
      };
    } catch (error) {
      console.error('Error en updateFunnelStages:', error);
      throw error;
    }
  }

  async putFunnelName(funnelId, name) {
    const funnel = await FunnelModel.findByPk(funnelId);
    if (!funnel) {
      throw new Error('Funnel no encontrado');
    }
    funnel.name = name;
    funnel.updatedAt = new Date();
    await funnel.save();
    return {
      id: funnel.id,
      name: funnel.name
    };
  }
  async putFunnelStatus(funnelId, statusId) {
    const funnel = await FunnelModel.findByPk(funnelId);
    if (!funnel) {
      throw new Error('Funnel no encontrado');
    }
    funnel.statusId = statusId;
    funnel.updatedAt = new Date();
    await funnel.save();
    return {
      id: funnel.id,
      name: funnel.name
    };
  }
}

module.exports = FunnelServices;
