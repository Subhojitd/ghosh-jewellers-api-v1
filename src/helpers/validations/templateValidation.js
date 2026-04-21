const manageTemplateValidation = async (params) => {
  if (!params?.name) throw new Error("Name field is required.")
  if (!params?.twilio_template_id) throw new Error("Template id field is required.")

  return true
};

module.exports = {
  manageTemplateValidation,
};
