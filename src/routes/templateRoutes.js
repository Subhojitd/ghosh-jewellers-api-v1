const express = require("express");
const router = express.Router();

const { authenticate } = require("../middlewares/authMiddleware")

const controller = require("../controllers/templateController");

// Middleware
router.use(authenticate)

router.post("/", controller.createTemplate);
router.get("/", controller.getTemplates);
router.put("/:template_id", controller.updateTemplate);
router.delete("/:template_id", controller.deleteTemplate);

module.exports = router;
