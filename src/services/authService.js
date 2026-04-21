const { signupValidation, loginValidation } = require('../helpers/validations/authValidation');
const { signToken } = require('../utils/jwtUtils');
const { hashPassword } = require('../utils/encryptionUtils');
const db = require('../models');

const signup = async (req) => {
  try {
    const { body } = req;

    //  Validaton
    signupValidation(body);

    // Create
    await db.user.create({ ...body, password: hashPassword(body.password) });

    return { status: 200, message: 'You have registered successfully' };
  } catch (error) {
    return { status: 400, message: error.message };
  }
};

const login = async (req) => {
  try {
    const { body } = req;
    const { error, user } = await loginValidation(body);
    if (error) return { status: 400, message: error };

    const accessToken = signToken({ _id: user?._id });

    return {
      status: 200,
      message: 'You have logged in successfully',
      data: {
        name: user?.name,
        email: user?.email,
        access_token: accessToken,
      },
    };
  } catch (error) {
    return { status: 400, message: error.message };
  }
};

module.exports = {
  signup,
  login,
};
