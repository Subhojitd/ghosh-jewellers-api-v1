const express = require("express");
const router = express.Router();

const authRoutes = require("./authRoutes");
const userRoutes = require("./userRoutes");
const customerRoutes = require("./customerRoutes");
const templateRoutes = require("./templateRoutes");
const messageRoutes = require("./messageRoutes");

router.use("/", authRoutes);
router.use("/users", userRoutes);
router.use("/templates", templateRoutes);
router.use("/customers", customerRoutes);
router.use("/messages", messageRoutes);

module.exports = router;