const db = require('../models');

exports.messageStatus = async (req, res) => {
  try {
    console.log('Twilio Status Webhook:', req.body);

    const sid = req.body.MessageSid;
    const status = req.body.MessageStatus;

    // Validate required fields
    if (!sid || !status) {
      console.log('Missing MessageSid or MessageStatus');
      return res.status(400).json({ message: 'Invalid webhook payload' });
    }

    // Update message status in DB
    const updated = await db.messageLog.updateOne(
      { sid: sid },
      {
        status: status,
        updatedAt: new Date(),
      },
      { new: true }
    );

    if (!updated) {
      console.log(`No record found for SID: ${sid}`);
    } else {
      console.log('Status updated:', updated.sid, updated.status);
    }

    return res.sendStatus(200);
  } catch (error) {
    console.error('Webhook Error:', error.message);
    return res.sendStatus(500);
  }
};
