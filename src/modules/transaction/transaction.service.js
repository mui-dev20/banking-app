const transactionRepository = require("./transaction.repository");
const accountRepository = require("../account/account.repository");
const { generateReference } = require("../../utils/reference");
const logger = require("../../utils/logger");

const transfer = async (
  userId,
  { fromAccountId, toAccountId, amount, note, idempotencyKey },
) => {
  if (amount <= 0) throw new Error("Amount must be greater than zero");
  if (fromAccountId === toAccountId)
    throw new Error("Cannot transfer to same account");

  // Idempotency check — same key = same request, return existing result
  const existing =
    await transactionRepository.findTransactionByReference(idempotencyKey);
  if (existing) {
    logger.info(`Duplicate transfer request blocked: ${idempotencyKey}`);
    return existing;
  }

  const senderAccount = await accountRepository.findAccountById(fromAccountId);
  if (!senderAccount) throw new Error("Sender account not found");
  if (senderAccount.userId !== userId) throw new Error("Forbidden");

  const receiverAccount = await accountRepository.findAccountById(toAccountId);
  if (!receiverAccount) throw new Error("Receiver account not found");

  logger.info(
    `Transfer initiated: ${amount} from account ${fromAccountId} to ${toAccountId}`,
  );

  const transaction = await transactionRepository.transfer({
    fromAccountId,
    toAccountId,
    amount,
    reference: idempotencyKey, // use idempotency key as reference
    note,
  });

  logger.info(`Transfer completed: ${transaction.reference}`);

  return transaction;
};

const getAccountTransactions = async (userId, accountId) => {
  const account = await accountRepository.findAccountById(accountId);
  if (!account) throw new Error("Account not found");
  if (account.userId !== userId) throw new Error("Forbidden");

  return transactionRepository.getTransactionsByAccountId(accountId);
};

module.exports = { transfer, getAccountTransactions };
