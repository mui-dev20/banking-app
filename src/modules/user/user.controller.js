const userService = require("./user.service");
const { successResponse, errorResponse } = require("../../utils/response");

const getUser = async (req, res) => {
  try {
    const user = await userService.getUserById(Number(req.params.id));
    return successResponse(res, user);
  } catch (error) {
    return errorResponse(res, error.message, 404);
  }
};

module.exports = { getUser };
