const express = require("express");
const router = express.Router();

const { authenticate } = require("../middlewares/authMiddleware")

const controller = require("../controllers/userController");

// Middleware
router.use(authenticate)

router.get("/details", controller.userDetails);

module.exports = router;
