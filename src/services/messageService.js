const path = require('path');
const client = require('../config/twilio');
const db = require('../models');
const fs = require('fs-extra');
const { createMessageValidation } = require('../helpers/validations/messageValidation');
const { ObjectId } = require('mongoose').Types;

const createMessage = async (req, res) => {
  try {
    const { body } = req;
    const { authenticatedUser } = res.locals;

    console.log('body', body);

    createMessageValidation(body);

    const template = await db.template.findOne({ _id: new ObjectId(body?.template_id) }).lean();

    const where = { deleted_at: null };

    if (!body?.is_all_customer) {
      where._id = { $in: body?.user_ids?.map((id) => new ObjectId(id)) };
    }

    const customers = await db.customer.find(where).lean();
    if (!customers?.length) throw new Error('Customers are not valid.');

    // Create main message record
    const message = await db.message.create({
      template_id: template?._id,
      message: body.message,
      channel: body.channel,
      created_by: authenticatedUser?.id,
    });

    // Send messages
    for (const customer of customers) {
      for (const ch of body.channel) {
        const phone = `+91${customer?.phone}`;

        const payload = {
          body: body.message,
          statusCallback: process.env.WEBHOOK_URL,
        };

        if (ch === 'whatsapp') {
          payload.from = process.env.WHATSAPP_NUMBER;
          payload.to = `whatsapp:${phone}`;
          payload.contentSid = template?.twilio_template_id;
          payload.contentVariables = JSON.stringify(body?.template_variables);
        }

        if (ch === 'sms') {
          payload.from = process.env.TWILIO_PHONE;
          payload.to = phone;
          payload.body = body?.message;
        }

        let status = 'pending',
          sid;
        try {
          console.log('payload', payload);
          const response = await client.messages.create(payload);
          status = response.status;
          sid = response.sid;
        } catch (error) {
          console.log(error);
          status = 'failed';
        }

        // Create message log record
        await db.messageLog.create({
          message_id: message?._id,
          customer_id: customer?._id,
          phone: customer?.phone,
          channel: ch,
          sid,
          status,
        });
      }
    }

    return { status: 200, message: 'Messages sent successfully' };
  } catch (error) {
    console.error('Message sending failed:', error);
    return { status: 400, message: error.message };
  }
};

const getMessages = async (req) => {
  try {
    const messages = await db.message
      .find({ deleted_at: null })
      .populate('template_id')
      .sort({ created_at: -1 })
      .lean();
    return { status: 200, message: 'Messages fetched', data: messages };
  } catch (error) {
    console.error('Message fetched failed:', error);
    return { status: 400, message: error.message };
  }
};

const getMessageLogs = async (req) => {
  try {
    const { message_id } = req.params;
    const messages = await db.messageLog
      .find({ deleted_at: null, message_id: new ObjectId(message_id) })
      .populate('customer_id')
      .lean();
    return { status: 200, message: 'Message log fetched', data: messages };
  } catch (error) {
    console.error('Message fetched failed:', error);
    return { status: 400, message: error.message };
  }
};

const getMessageLog = async (req) => {
  try {
    const { sid } = req.params;
    const message = await client.messages(sid).fetch();

    return { status: 200, message: 'Messages sent fetched', data: message };
  } catch (error) {
    console.error('Message fetched failed:', error);
    return { status: 400, message: error.message };
  }
};

const createMessageBackup = async (req, res) => {
  try {
    const { body, files = [] } = req;
    const { authenticatedUser } = res.locals;

    console.log('body', body, files);

    createMessageValidation(body);

    const where = { deleted_at: null };

    if (!body?.is_all_customer) {
      where._id = { $in: body?.user_ids?.map((id) => new ObjectId(id)) };
    }

    const customers = await db.customer.find(where).lean();
    if (!customers?.length) throw new Error('Customers are not valid.');

    const _id = new ObjectId();

    const host = `${req.protocol}://${req.get('host')}`;

    // Create dynamic folder
    const folderPath = path.join('tmp', String(_id));
    await fs.ensureDir(folderPath);

    // Move uploaded files into message folder
    const mediaUrls = [];
    const filesUrls = [];

    for (const file of files) {
      // Get file extension (including the dot)
      const ext = path.extname(file.originalname); // e.g., ".jpg", ".png"

      // Build a new filename with the original extension
      const newFilename = `${file.filename}${ext}`;
      const newPath = path.join(folderPath, newFilename);

      // Move the file to your folder
      await fs.move(file.path, newPath);

      // Push URLs
      mediaUrls.push(`${host}/tmp/${_id}/${newFilename}`);
      filesUrls.push(newFilename);
    }

    // Create main message record
    await db.message.create({
      _id,
      message: body.message,
      files: filesUrls,
      channel: body.channel,
      created_by: authenticatedUser?.id,
    });

    // Send messages
    for (const customer of customers) {
      for (const ch of body.channel) {
        const phone = `+91${customer?.phone}`;

        const payload = {
          body: body.message,
        };

        if (ch === 'whatsapp') {
          payload.from = process.env.WHATSAPP_NUMBER;
          payload.to = `whatsapp:${phone}`;

          if (mediaUrls.length) payload.mediaUrl = mediaUrls;
        }

        if (ch === 'sms') {
          payload.from = process.env.TWILIO_PHONE;
          payload.to = phone;
        }

        let status = 'pending',
          sid;
        try {
          console.log('payload', payload);
          const response = await client.messages.create(payload);
          status = response.status;
          sid = response.sid;
        } catch (error) {
          console.log(error);
          status = 'failed';
        }

        // Create message log record
        await db.messageLog.create({
          message_id: _id,
          customer_id: customer?._id,
          phone: customer?.phone,
          channel: ch,
          sid,
          status,
        });
      }
    }

    return { status: 200, message: 'Messages sent successfully' };
  } catch (error) {
    console.error('Message sending failed:', error);
    return { status: 400, message: error.message };
  }
};

module.exports = {
  createMessage,
  getMessages,
  getMessageLogs,
  getMessageLog,
};
