const FunnelServices = require('../services/funnelServices.js');

const { http } = require('../utils/index');

const services = new FunnelServices();

// GETS
async function getFunnelNameInfo(req, res, next) {
  try {
    const { funnelId } = req.params;
    const funnel = await services.fetchAllBasicNameFunnel(funnelId);
    if (!funnel) {
      return http.sendOk(res, `Funnels no encontrado`, funnel);
    } else {
      return http.sendOk(res, `Funnels encontrado correctamente`, funnel);
    }
  } catch (error) {
    next(error);
  }
}
async function getAllBasicFunnelInfo(req, res, next) {
  try {
    const funnel = await services.fetchAllBasicFunnel();
    if (!funnel) {
      return http.sendOk(res, `Funnels no encontrado`, funnel);
    } else {
      return http.sendOk(res, `Funnels encontrado correctamente`, funnel);
    }
  } catch (error) {
    next(error);
  }
}
async function getClientFunnel(req, res, next) {
  try {
    const { clientId } = req.params;
    const funnel = await services.fetchClientFunnel(clientId);
    if (!funnel) {
      return http.sendOk(res, `Funnels no encontrado`, funnel);
    } else {
      return http.sendOk(res, `Funnels encontrado correctamente`, funnel);
    }
  } catch (error) {
    next(error);
  }
}

async function getFunnelClients(req, res, next) {
  try {
    const clients = await services.fetchFunnelClients();
    if (clients.length === 0) {
      return http.sendOk(res, `No se encontraron perfiles`, clients);
    } else {
      return http.sendOk(res, `${clients.length} perfiles Encontrados`, clients);
    }
  } catch (error) {
    next(error);
  }
}

async function getBasicFunnelInfo(req, res, next) {
  try {
    const { id } = req.params;
    const funnel = await services.fetchBasicFunnel(id);
    if (!funnel) {
      return http.sendOk(res, `Funnel no encontrado`, funnel);
    } else {
      return http.sendOk(res, `Funnel encontrado correctamente`, funnel);
    }
  } catch (error) {
    next(error);
  }
}
async function getStageInfo(req, res, next) {
  try {
    const { funnelId, stageOrder } = req.body;
    const funnel = await services.fetchStage(funnelId, stageOrder);
    if (!funnel) {
      return http.sendOk(res, `Funnel no encontrado`, funnel);
    } else {
      return http.sendOk(res, `Funnel encontrado correctamente`, funnel);
    }
  } catch (error) {
    next(error);
  }
}
// POSTS
async function createBasicFunnel(req, res, next) {
  try {
    const { name } = req.body;

    const funnel = await services.postBasicFunnel(name);
    if (!funnel) {
      return http.sendOk(res, `Error al crear un funnel`, funnel);
    } else {
      return http.sendOk(res, `Funnel creado correctamente`, funnel);
    }
  } catch (error) {
    next(error);
  }
}
async function createSingleStage(req, res, next) {
  try {
    const { funnelId, stage, fields, reviewFields } = req.body;

    const funnel = await services.postSingleStage(funnelId, stage, fields, reviewFields);
    if (!funnel) {
      return http.sendOk(res, `Error al crear un funnel`, funnel);
    } else {
      return http.sendOk(res, `Funnel creado correctamente`, funnel);
    }
  } catch (error) {
    next(error);
  }
}
// PUT

async function editSingleStage(req, res, next) {
  try {
    const { funnelId, stage, fields, reviewFields } = req.body;
    const { stageId } = req.params;

    const funnel = await services.putSingleStage(funnelId, stageId, stage, fields, reviewFields);
    if (!funnel) {
      return http.sendOk(res, `Error al editar un funnel`, funnel);
    } else {
      return http.sendOk(res, `Funnel editado correctamente`, funnel);
    }
  } catch (error) {
    next(error);
  }
}
async function putFunnelStages(req, res, next) {
  try {
    const { stages, statusId } = req.body;
    const { funnelId } = req.params;

    const funnel = await services.putFunnelStages(funnelId, stages, statusId);
    if (!funnel) {
      return http.sendOk(res, `Error al editar un funnel`, funnel);
    } else {
      return http.sendOk(res, `Funnel editado correctamente`, funnel);
    }
  } catch (error) {
    next(error);
  }
}
async function putClientFunnel(req, res, next) {
  try {
    const { funnelId, clientId } = req.params;

    const funnel = await services.assignClientFunnel(clientId, funnelId);
    if (!funnel) {
      return http.sendOk(res, `Error al editar un funnel`, funnel);
    } else {
      return http.sendOk(res, `Funnel editado correctamente`, funnel);
    }
  } catch (error) {
    next(error);
  }
}
async function putFunnelName(req, res, next) {
  try {
    const { funnelId } = req.params;
    const { name } = req.body;

    const funnel = await services.putFunnelName(funnelId, name);
    if (!funnel) {
      return http.sendOk(res, `Error al crear un funnel`, funnel);
    } else {
      return http.sendOk(res, `Funnel creado correctamente`, funnel);
    }
  } catch (error) {
    next(error);
  }
}
async function editFunnelStatus(req, res, next) {
  try {
    const { funnelId } = req.params;
    const { statusId } = req.body;

    const funnel = await services.putFunnelStatus(funnelId, statusId);
    if (!funnel) {
      return http.sendOk(res, `Error al crear un funnel`, funnel);
    } else {
      return http.sendOk(res, `Funnel creado correctamente`, funnel);
    }
  } catch (error) {
    next(error);
  }
}
module.exports = {
  editFunnelStatus,
  putFunnelName,
  getFunnelNameInfo,
  getClientFunnel,
  putFunnelStages,
  createBasicFunnel,
  createSingleStage,
  getBasicFunnelInfo,
  getAllBasicFunnelInfo,
  getStageInfo,
  editSingleStage,
  getFunnelClients,
  putClientFunnel
};
