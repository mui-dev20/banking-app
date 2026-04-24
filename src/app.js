const express = require("express");
const app = express();
const { errorHandler } = require("./middlewares/error.middleware");

app.use(express.json());

const authRoutes = require("./modules/auth/auth.routes");
const userRoutes = require("./modules/user/user.routes");
const accountRoutes = require("./modules/account/account.routes");
const transactionRoutes = require("./modules/transaction/transaction.routes");

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/accounts", accountRoutes);
app.use("/api/transactions", transactionRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Must be last
app.use(errorHandler);

module.exports = app;
