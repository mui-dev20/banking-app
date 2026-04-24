const userRepository = require("./user.repository");

const getUserById = async (id) => {
  const user = await userRepository.findUserById(id);
  if (!user) throw new Error("User not found");
  return user;
};

module.exports = { getUserById };
