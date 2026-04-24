const { z } = require("zod");

const transferSchema = z.object({
  fromAccountId: z.number().int().positive("Invalid sender account"),
  toAccountId: z.number().int().positive("Invalid receiver account"),
  amount: z.number().positive("Amount must be greater than zero"),
  note: z.string().max(255).optional(),
  idempotencyKey: z.string().min(1, "Idempotency key is required"),
});

module.exports = { transferSchema };
