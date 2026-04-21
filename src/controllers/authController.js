const service = require("../services/authService");

const signup = async (req, res) => {
  const data = await service.signup(req);
  return res.status(data.status).send(data);
};

const login = async (req, res) => {
  const data = await service.login(req);
  return res.status(data.status).send(data);
};

module.exports = {
  signup,
  login
}