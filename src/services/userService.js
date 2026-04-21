const db = require("../models")

const userDetails = async (req, res) => {
  try {
    const { authenticatedUser } = res.locals;

    const getUser = await db.user.findOne({ _id: authenticatedUser?._id }, { name: 1, email: 1, phone: 1 }).lean()
    if (!getUser) throw new Error("User does not exist.")

    return {
      status: 200,
      message: "User fetched.",
      data: getUser
    };
  } catch (error) {
    return { status: 400, message: error.message };
  }
};

module.exports = {
  userDetails
}
