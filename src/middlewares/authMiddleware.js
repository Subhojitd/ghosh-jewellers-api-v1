const { verifyToken, TokenExpiredError, JsonWebTokenError } = require("../utils/jwtUtils");
const db = require("../models");

const authenticate = async (req, res, next) => {
  try {
    const authorizationHeader = req.headers.authorization;
    if (!authorizationHeader || authorizationHeader === "null" || !authorizationHeader.startsWith("Bearer ")) return res.status(401).send({ status: 401, message: "No token was provided.", invalid: true });

    const token = authorizationHeader.split(" ")[1];
    const decoded = verifyToken(token);

    const user = await db.user.findOne({ _id: decoded?._id, deleted_at: null }).select("-password").lean();

    if (!user || !decoded) return res.status(401).send({ status: 401, message: "Invalid token, please try again.", invalid: true });

    res.locals.authenticatedUser = { ...decoded, ...user };

    return next();
  } catch (error) {
    return res.status(401).send({
      status: 401,
      message: error.message,
      expired: error instanceof TokenExpiredError ? true : false,
      invalid: error instanceof JsonWebTokenError ? true : false,
    });
  }
};

module.exports = {
  authenticate
}