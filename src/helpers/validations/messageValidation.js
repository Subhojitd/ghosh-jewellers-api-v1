const createMessageValidation = (params) => {
  if (!params?.is_all_customer && !Array.isArray(params?.user_ids) || params?.user_ids.length === 0) {
    throw new Error("Atleast one user is required.")
  }

  if (!Array.isArray(params?.channel) || params?.channel.length === 0) {
    throw new Error("channel must be an array")
  }

  const allowedChannels = ["sms", "whatsapp"];
  const invalidChannel = params?.channel.find((c) => !allowedChannels.includes(c));

  if (invalidChannel) throw new Error(`Invalid channel: ${invalidChannel}`)

  if (params?.channel?.includes("whatsapp")) {
    if (!params?.template_id) {
      throw new Error("Template is required.")
    }

    if (params?.template_variables && typeof params.template_variables !== "object") {
      throw new Error("template_variables must be an object");
    }

    for (const [key, value] of Object.entries(params.template_variables || {})) {
      // value should be non-empty string
      if (!value) {
        throw new Error(`${key} is required.`);
      }
    }

  }

  if (params?.channel?.includes("sms") && !params?.message) throw new Error("Message is required.");


  return true
};

module.exports = {
  createMessageValidation,
};
