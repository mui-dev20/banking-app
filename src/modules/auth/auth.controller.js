const authService = require("./auth.service");
const { successResponse, errorResponse } = require("../../utils/response");

const register = async (req, res) => {
  try {
    const user = await authService.register(req.body);
    return successResponse(res, user, "User registered successfully", 201);
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
};

const login = async (req, res) => {
  try {
    const result = await authService.login(req.body);
    return successResponse(res, result, "Login successful");
  } catch (error) {
    return errorResponse(res, error.message, 401);
  }
};

module.exports = { register, login };
