const ClientServices = require('../services/clientServices.js');

const { http } = require('../utils/index');

const services = new ClientServices();

async function getClients(req, res, next) {
  try {
    const clients = await services.fetchAllClients();
    if (clients.length === 0) {
      return http.sendOk(res, `No se encontraron perfiles`, clients);
    } else {
      return http.sendOk(res, `${clients.length} perfiles Encontrados`, clients);
    }
  } catch (error) {
    next(error);
  }
}
async function getSingleClient(req, res, next) {
  try {
    const { id } = req.params;

    const client = await services.fetchSingleClient(id);
    if (!client) {
      return http.badRequest(res, `Client no encontrado`);
    } else {
      return http.sendOk(res, 'Cliente encontrado', client);
    }
  } catch (error) {
    next(error);
  }
}
async function getClientUsers(req, res, next) {
  try {
    const { id } = req.params;

    const client = await services.fetchClientUsers(id);
    if (!client) {
      return http.badRequest(res, `Client no encontrado`);
    } else {
      return http.sendOk(res, 'Cliente encontrado', client);
    }
  } catch (error) {
    next(error);
  }
}

async function createClient(req, res, next) {
  try {
    const { name, rut, address, position, region, commune, contactName, email, category, plan } =
      req.body;

    const client = await services.registerClientWithBasicData(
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
    );
    if (!client) {
      return http.badRequest(res, `Error al crear cliente`);
    } else {
      return http.sendOk(res, 'Cliente creado correctamente', client);
    }
  } catch (error) {
    next(error);
  }
}

async function editClient(req, res, next) {
  try {
    const { clientId } = req.params;
    const { name, rut, address, position, region, commune, contactName, email, category, plan } =
      req.body;

    const client = await services.updateClientBasicData(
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
    );
    if (!client) {
      return http.badRequest(res, `Error al crear cliente`);
    } else {
      return http.sendOk(res, 'Cliente creado correctamente', client);
    }
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getClientUsers,
  editClient,
  createClient,
  getClients,
  getSingleClient
};
