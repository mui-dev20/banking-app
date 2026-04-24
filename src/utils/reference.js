const crypto = require("crypto");

const generateReference = () => {
  return `TXN-${Date.now()}-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
};

module.exports = { generateReference };
