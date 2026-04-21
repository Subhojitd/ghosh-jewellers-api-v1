const { isEmail, isPhone } = require("../../utils/validationUtils");

const manageCustomerValidation = async (params) => {
  if (!params?.name) throw new Error("Name field is required.")
  // if (!params?.email) throw new Error("Email field is required.");
  // if (params?.email && !isEmail(params.email)) throw new Error("Email is not valid email.");
  if (!params?.phone) throw new Error("Phone field is required.");
  if (params?.phone && !isPhone(params?.phone)) throw new Error("Phone no. is not valid.");
  return true
};

module.exports = {
  manageCustomerValidation,
};
