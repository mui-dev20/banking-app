require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { PrismaMariaDb } = require("@prisma/adapter-mariadb");

const adapter = new PrismaMariaDb({
  host: "localhost",
  port: 3306,
  user: "root",
  password: "", // your XAMPP password or empty
  database: "banking_db",
  connectionLimit: 5,
});

const prisma = new PrismaClient({
  adapter,
  log: ["error", "warn"],
});

module.exports = prisma;
