const { manageTemplateValidation } = require("../helpers/validations/templateValidation")
const db = require("../models")
const { searchQueryBuilder } = require("../helpers")

const createTemplate = async (req) => {
  try {
    const { body } = req;

    // Validaton
    await manageTemplateValidation(body);

    // Create
    const data = await db.template.create(body)

    return {
      status: 200,
      message: "Template successfully created.",
      data
    };
  } catch (error) {
    return { status: 400, message: error.message };
  }
};

const getTemplates = async (req) => {
  try {
    const { query } = req;

    // generate search params
    const finalParams = searchQueryBuilder(query, ["name", "twilio_template_id"])

    // Get all the template
    const data = await db.template.find(finalParams)

    return {
      status: 200,
      message: "List fetched",
      data
    };
  } catch (error) {
    return { status: 400, message: error.message };
  }
};

const updateTemplate = async (req) => {
  try {
    const { template_id } = req.params;
    const { body } = req;

    // Fetch template
    const template = await db.template.findOne({ deleted_at: null, _id: template_id }).lean();
    if (!template) throw new Error("Template does not exist.")

    // Validaton
    await manageTemplateValidation(body);

    // Updated
    const data = await db.template.updateOne({ _id: template?._id }, { $set: body })

    return {
      status: 200,
      message: "Template successfully updated.",
      data
    };
  } catch (error) {
    return { status: 400, message: error.message };
  }
};

const deleteTemplate = async (req) => {
  try {
    const { template_id } = req.params;

    // Fetch template
    const template = await db.template.findOne({ deleted_at: null, _id: template_id }).lean();
    if (!template) throw new Error("Template does not exist.")

    // Delete
    await db.template.deleteOne({ _id: template?._id })

    return {
      status: 200,
      message: "Template successfully Deleted.",
    };
  } catch (error) {
    return { status: 400, message: error.message };
  }
};

module.exports = {
  createTemplate,
  getTemplates,
  updateTemplate,
  deleteTemplate,
}
