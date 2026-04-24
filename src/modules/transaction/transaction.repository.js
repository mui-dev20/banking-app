const prisma = require("../../prisma/client");

// Transfer money between accounts atomically
const transfer = async ({
  fromAccountId,
  toAccountId,
  amount,
  reference,
  note,
}) => {
  return prisma.$transaction(async (tx) => {
    // 1. Lock and fetch sender account
    const sender = await tx.$queryRaw`
      SELECT * FROM Account 
      WHERE id = ${fromAccountId} 
      FOR UPDATE
    `;

    if (!sender[0]) throw new Error("Sender account not found");
    if (!sender[0].isActive) throw new Error("Sender account is inactive");

    const senderBalance = parseFloat(sender[0].balance);
    const transferAmount = parseFloat(amount);

    // 2. Check sufficient funds
    if (senderBalance < transferAmount) {
      throw new Error("Insufficient funds");
    }

    // 3. Lock and fetch receiver account
    const receiver = await tx.$queryRaw`
      SELECT * FROM Account 
      WHERE id = ${toAccountId} 
      FOR UPDATE
    `;

    if (!receiver[0]) throw new Error("Receiver account not found");
    if (!receiver[0].isActive) throw new Error("Receiver account is inactive");

    // 4. Debit sender
    await tx.account.update({
      where: { id: fromAccountId },
      data: { balance: { decrement: transferAmount } },
    });

    // 5. Credit receiver
    await tx.account.update({
      where: { id: toAccountId },
      data: { balance: { increment: transferAmount } },
    });

    // 6. Record the transaction
    const transaction = await tx.transaction.create({
      data: {
        fromAccountId,
        toAccountId,
        amount: transferAmount,
        reference,
        note,
        status: "COMPLETED",
      },
    });

    return transaction;
  });
};

const getTransactionsByAccountId = async (accountId) => {
  return prisma.transaction.findMany({
    where: {
      OR: [{ fromAccountId: accountId }, { toAccountId: accountId }],
    },
    orderBy: { createdAt: "desc" },
  });
};

const findTransactionByReference = async (reference) => {
  return prisma.transaction.findUnique({ where: { reference } });
};

module.exports = {
  transfer,
  getTransactionsByAccountId,
  findTransactionByReference,
};
