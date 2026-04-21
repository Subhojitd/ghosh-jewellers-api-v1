const express = require("express");
const router = express.Router();

const { authenticate } = require("../middlewares/authMiddleware")

const controller = require("../controllers/customerController");

// Middleware
router.use(authenticate)

router.post("/", controller.createCustomer);
router.get("/", controller.getCustomers);
router.put("/:customer_id", controller.updateCustomer);
router.delete("/:customer_id", controller.deleteCustomer);

module.exports = router;
