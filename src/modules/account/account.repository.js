const prisma = require("../../prisma/client");

const createAccount = async (data) => {
  return prisma.account.create({ data });
};

const findAccountsByUserId = async (userId) => {
  return prisma.account.findMany({ where: { userId } });
};

const findAccountById = async (id) => {
  return prisma.account.findUnique({ where: { id } });
};

const findAccountByNumber = async (accountNumber) => {
  return prisma.account.findUnique({ where: { accountNumber } });
};

module.exports = {
  createAccount,
  findAccountsByUserId,
  findAccountById,
  findAccountByNumber,
};
