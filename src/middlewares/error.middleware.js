const logger = require("../utils/logger");
const { errorResponse } = require("../utils/response");

const errorHandler = (err, req, res, next) => {
  logger.error({
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  });

  return errorResponse(res, "Internal server error", 500);
};

module.exports = { errorHandler };
