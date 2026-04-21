const service = require("../services/userService");

const userDetails = async (req, res) => {
  const data = await service.userDetails(req, res);
  return res.status(data.status).send(data);
};

module.exports = {
  userDetails,
}