const service = require("../services/templateService");

const createTemplate = async (req, res) => {
  const data = await service.createTemplate(req);
  return res.status(data.status).send(data);
};

const getTemplates = async (req, res) => {
  const data = await service.getTemplates(req);
  return res.status(data.status).send(data);
};

const updateTemplate = async (req, res) => {
  const data = await service.updateTemplate(req);
  return res.status(data.status).send(data);
};

const deleteTemplate = async (req, res) => {
  const data = await service.deleteTemplate(req);
  return res.status(data.status).send(data);
};

module.exports = {
  createTemplate,
  getTemplates,
  updateTemplate,
  deleteTemplate
}