const service = require("../services/customerService");

const createCustomer = async (req, res) => {
  const data = await service.createCustomer(req);
  return res.status(data.status).send(data);
};

const getCustomers = async (req, res) => {
  const data = await service.getCustomers(req);
  return res.status(data.status).send(data);
};

const updateCustomer = async (req, res) => {
  const data = await service.updateCustomer(req);
  return res.status(data.status).send(data);
};

const deleteCustomer = async (req, res) => {
  const data = await service.deleteCustomer(req);
  return res.status(data.status).send(data);
};

module.exports = {
  createCustomer,
  getCustomers,
  updateCustomer,
  deleteCustomer
}