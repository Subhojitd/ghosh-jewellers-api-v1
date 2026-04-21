const { manageCustomerValidation } = require("../helpers/validations/customerValidation")
const db = require("../models")
const { searchQueryBuilder } = require("../helpers")

const createCustomer = async (req) => {
  try {
    const { body } = req;

    // Validaton
    await manageCustomerValidation(body);

    // Create
    const data = await db.customer.create(body)

    return {
      status: 200,
      message: "Customer successfully created.",
      data
    };
  } catch (error) {
    return { status: 400, message: error.message };
  }
};

const getCustomers = async (req) => {
  try {
    const { query } = req;

    // generate search params
    const finalParams = searchQueryBuilder(query, ["name", "email", "phone"])

    // Get all the customer
    const data = await db.customer.find(finalParams)

    return {
      status: 200,
      message: "List fetched",
      data
    };
  } catch (error) {
    return { status: 400, message: error.message };
  }
};

const updateCustomer = async (req) => {
  try {
    const { customer_id } = req.params;
    const { body } = req;

    // Fetch customer
    const customer = await db.customer.findOne({ deleted_at: null, _id: customer_id }).lean();
    if (!customer) throw new Error("Customer does not exist.")

    // Validaton
    await manageCustomerValidation(body);

    // Updated
    const data = await db.customer.updateOne({ _id: customer?._id }, { $set: body })

    return {
      status: 200,
      message: "Customer successfully updated.",
      data
    };
  } catch (error) {
    return { status: 400, message: error.message };
  }
};

const deleteCustomer = async (req) => {
  try {
    const { customer_id } = req.params;

    // Fetch customer
    const customer = await db.customer.findOne({ deleted_at: null, _id: customer_id }).lean();
    if (!customer) throw new Error("Customer does not exist.")

    // Delete
    await db.customer.deleteOne({ _id: customer?._id })

    return {
      status: 200,
      message: "Customer successfully Deleted.",
    };
  } catch (error) {
    return { status: 400, message: error.message };
  }
};

module.exports = {
  createCustomer,
  getCustomers,
  updateCustomer,
  deleteCustomer,
}
