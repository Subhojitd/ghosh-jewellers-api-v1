const db = require("../../models");
const { isEmail, isPhone } = require("../../utils/validationUtils");
const { comparePassword } = require("../../utils/encryptionUtils");

const signupValidation = (params) => {
  if (!params?.name) throw new Error("Name field is required.")
  if (!params?.email) throw new Error("Email field is required.");
  if (params?.email && !isEmail(params.email)) throw new Error("Email is not valid.");
  if (!params?.phone) throw new Error("Phone field is required.");
  if (params?.phone && !isPhone(params?.phone)) throw new Error("Phone no. is not valid.");
  if (!params?.password) throw new Error("Password field is required.");
  return true
};

const loginValidation = async (params) => {
  if (!params?.email) return { error: "Email field is required.", user: null };
  if (params?.email && !isEmail(params.email)) return { error: "Email is not a valid email.", user: null };
  if (!params?.password) return { error: "Password field is required.", user: null };

  const checkUser = await db.user.findOne({ email: params?.email?.toLowerCase(), deleted_at: null }).lean();
  if (!checkUser) return { error: "This email is not registered with us.", user: null };
  if (checkUser && !comparePassword(params?.password, checkUser?.password || "")) return { error: "Incorrect Email or Password.", user: null };
  if (!checkUser?.status) return { error: "Inactive users cannot log in." };
  return { error: undefined, user: checkUser };
};

module.exports = {
  signupValidation,
  loginValidation,
};
