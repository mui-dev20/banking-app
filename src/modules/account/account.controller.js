const accountService = require("./account.service");
const { successResponse, errorResponse } = require("../../utils/response");

const createAccount = async (req, res) => {
  try {
    const account = await accountService.createAccount(
      req.user.userId,
      req.body,
    );
    return successResponse(res, account, "Account created successfully", 201);
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
};

const getMyAccounts = async (req, res) => {
  try {
    const accounts = await accountService.getUserAccounts(req.user.userId);
    return successResponse(res, accounts);
  } catch (error) {
    return errorResponse(res, error.message, 404);
  }
};

const getAccountById = async (req, res) => {
  try {
    const account = await accountService.getAccountById(
      Number(req.params.id),
      req.user.userId,
    );
    return successResponse(res, account);
  } catch (error) {
    const status = error.message === "Forbidden" ? 403 : 404;
    return errorResponse(res, error.message, status);
  }
};

module.exports = { createAccount, getMyAccounts, getAccountById };
    