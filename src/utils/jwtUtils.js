const jwt = require("jsonwebtoken");
const { TokenExpiredError, JsonWebTokenError } = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET_KEY;
const JWT_EXPIRATION = "1w";

const signToken = (payload = {}, options = {}, SECRET_KEY = "") => {
  return jwt.sign(payload, SECRET_KEY || JWT_SECRET, { expiresIn: JWT_EXPIRATION, ...options });
};

const verifyToken = (token = "") => {
  return jwt.verify(token, JWT_SECRET);
};

const decodeToken = (token = "") => {
  return jwt.decode(token);
};

module.exports = {
  signToken,
  verifyToken,
  decodeToken,
  TokenExpiredError,
  JsonWebTokenError,
};
