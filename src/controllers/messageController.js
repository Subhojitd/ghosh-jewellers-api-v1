const service = require("../services/messageService");

const createMessage = async (req, res) => {
  const data = await service.createMessage(req, res);
  return res.status(data.status).send(data);
};

const getMessages = async (req, res) => {
  const data = await service.getMessages(req, res);
  return res.status(data.status).send(data);
};

const getMessageLogs = async (req, res) => {
  const data = await service.getMessageLogs(req, res);
  return res.status(data.status).send(data);
};

const getMessageLog = async (req, res) => {
  const data = await service.getMessageLog(req, res);
  return res.status(data.status).send(data);
};

module.exports = {
  createMessage,
  getMessages,
  getMessageLogs,
  getMessageLog
}