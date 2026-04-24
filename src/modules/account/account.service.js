const accountRepository = require("./account.repository");
const { generateAccountNumber } = require("../../utils/generate");

const createAccount = async (userId, { currency = "USD" }) => {
  const accountNumber = generateAccountNumber();

  const account = await accountRepository.createAccount({
    userId,
    accountNumber,
    currency,
    balance: 0,
  });

  return account;
};

const getUserAccounts = async (userId) => {
  const accounts = await accountRepository.findAccountsByUserId(userId);
  if (!accounts.length) throw new Error("No accounts found");
  return accounts;
};

const getAccountById = async (id, userId) => {
  const account = await accountRepository.findAccountById(id);

  if (!account) throw new Error("Account not found");

  // Security: ensure the account belongs to the requesting user
  if (account.userId !== userId) throw new Error("Forbidden");

  return account;
};

module.exports = { createAccount, getUserAccounts, getAccountById };
