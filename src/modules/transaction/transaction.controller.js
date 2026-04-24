const transactionService = require("./transaction.service");
const { successResponse, errorResponse } = require("../../utils/response");

const transfer = async (req, res) => {
  try {
    const transaction = await transactionService.transfer(
      req.user.userId,
      req.body,
    );
    return successResponse(res, transaction, "Transfer successful", 201);
  } catch (error) {
    const status =
      error.message === "Forbidden"
        ? 403
        : error.message === "Insufficient funds"
          ? 422
          : 400;
    return errorResponse(res, error.message, status);
  }
};

const getAccountTransactions = async (req, res) => {
  try {
    const transactions = await transactionService.getAccountTransactions(
      req.user.userId,
      Number(req.params.accountId),
    );
    return successResponse(res, transactions);
  } catch (error) {
    const status = error.message === "Forbidden" ? 403 : 404;
    return errorResponse(res, error.message, status);
  }
};

module.exports = { transfer, getAccountTransactions };
