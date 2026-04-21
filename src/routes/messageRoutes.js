const express = require("express");
const router = express.Router();
// const multer = require("multer");

const { authenticate } = require("../middlewares/authMiddleware")
// const parseFormData = require("../middlewares/parseFormData");
const controller = require("../controllers/messageController");


// const upload = multer({ dest: "/tmp" }); // temporary file storage

// Middleware
router.use(authenticate)

// router.post("/", upload.array("files", 10), parseFormData, controller.createMessage);
router.post("/", controller.createMessage);
router.get("/", controller.getMessages);
router.get("/:message_id/logs", controller.getMessageLogs);
router.get("/:sid", controller.getMessageLog);

module.exports = router;
