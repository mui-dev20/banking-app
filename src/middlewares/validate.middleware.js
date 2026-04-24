const { errorResponse } = require("../utils/response");

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const issues = result.error?.issues || result.error?.errors || [];
    const message = issues.length > 0 ? issues[0].message : "Validation failed";
    return errorResponse(res, message, 422);
  }

  req.body = result.data;
  next();
};

module.exports = { validate };
