const express = require("express");
const cors = require("cors");
const { setHeaders, trimRequestBody, handleOptionsMethod } = require("./middlewares/expressMiddleware");
const routes = require("./routes");
const webhook = require("./webhooks/twilioWebhook");
const connectDB = require("./config/db");

const app = express();

app.use(setHeaders);
app.use(handleOptionsMethod);
app.use(trimRequestBody);
app.use(cors());
app.use(express.urlencoded());
app.use(express.json());

// Middleware to ensure DB is connected before any route runs
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).send("Database connection error", err);
  }
});

app.use("/api", routes);
app.post("/webhook/status", webhook.messageStatus);

module.exports = app;
