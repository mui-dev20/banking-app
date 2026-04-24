const crypto = require("crypto");

const generateAccountNumber = () => {
  // Generates a 10-digit unique account number
  const timestamp = Date.now().toString().slice(-6);
  const random = crypto.randomInt(1000, 9999).toString();
  return `${timestamp}${random}`;
};

module.exports = { generateAccountNumber };
