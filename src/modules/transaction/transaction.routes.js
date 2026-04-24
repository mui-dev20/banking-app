const express = require("express");
const router = express.Router();
const transactionController = require("./transaction.controller");
const { authenticate } = require("../../middlewares/auth.middleware");
const { validate } = require("../../middlewares/validate.middleware");
const { transferSchema } = require("./transaction.schema");

router.use(authenticate);

router.post(
  "/transfer",
  validate(transferSchema),
  transactionController.transfer,
);
router.get("/account/:accountId", transactionController.getAccountTransactions);

module.exports = router;
