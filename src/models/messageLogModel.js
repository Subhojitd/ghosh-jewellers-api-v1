const mongoose = require("mongoose");

const messageLogSchema = new mongoose.Schema(
  {
    message_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "messages",
      default: null,
    },
    customer_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "customers",
      default: null,
    },
    phone: {
      type: String,
      default: null,
      index: true,
    },
    channel: {
      type: String,
      enum: ["sms", "whatsapp"],
      default: "whatsapp",
      index: true,
    },
    sid: {
      type: String,
      default: null,
      index: true,
    },
    status: {
      type: String,
      default: "queued",
      index: true,
    },
    created_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      default: null,
    },
    updated_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      default: null,
    },
    deleted_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      default: null,
    },
    deleted_at: {
      type: Date,
      default: null,
      index: true,
    },
  },
  {
    timestamps: {
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  }
);

module.exports = mongoose.model("message_logs", messageLogSchema);
