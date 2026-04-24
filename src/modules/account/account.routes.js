const express = require("express");
const router = express.Router();
const accountController = require("./account.controller");
const { authenticate } = require("../../middlewares/auth.middleware");

// All account routes require authentication
router.use(authenticate);

router.post("/", accountController.createAccount);
router.get("/", accountController.getMyAccounts);
router.get("/:id", accountController.getAccountById);

module.exports = router;
