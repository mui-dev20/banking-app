# Banking API — Production-Grade Node.js Backend

A fully functional banking backend system built with **Node.js**, **Express**, **MySQL**, and **Prisma ORM**. Designed with real-world architecture patterns used in financial systems.

---

## Features

- **JWT Authentication** — Secure register/login with hashed passwords
- **Account Management** — Create and manage multiple bank accounts per user
- **Money Transfers** — Atomic transfers with full race condition protection
- **Double-Entry Bookkeeping** — Every transaction is traceable end-to-end
- **Idempotency** — Duplicate transfer requests are safely blocked
- **Input Validation** — Schema-level validation using Zod
- **Structured Logging** — Production-ready logging with Winston
- **Global Error Handling** — Consistent error responses across the API

---

## 🛠 Tech Stack

| Layer      | Technology      |
| ---------- | --------------- |
| Runtime    | Node.js         |
| Framework  | Express.js      |
| Database   | MySQL (MariaDB) |
| ORM        | Prisma v7       |
| Auth       | JWT + bcryptjs  |
| Validation | Zod             |
| Logging    | Winston         |

---

## Project Structure

```
banking-api/
├── src/
│   ├── config/
│   ├── middlewares/        # Auth, validation, error handling
│   ├── modules/
│   │   ├── auth/           # Register, login
│   │   ├── account/        # Account creation, balance
│   │   └── transaction/    # Transfers, history
│   ├── prisma/             # Prisma client instance
│   ├── utils/              # Logger, response formatter, generators
│   └── app.js
├── prisma/
│   └── schema.prisma
├── logs/
└── server.js
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- MySQL or MariaDB (XAMPP works fine)

### Installation

```bash
git clone https://github.com/yourusername/banking-api.git
cd banking-api
npm install
```

### Environment Setup

Create a `.env` file:

```env
PORT=3000
DATABASE_URL="mysql://root:@localhost:3306/banking_db"
JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=7d
```

### Database Setup

```bash
npx prisma migrate dev
npx prisma generate
```

### Run

```bash
npm run dev
```

---

## API Endpoints

### Auth

```
POST   /api/auth/register      Register a new user
POST   /api/auth/login         Login and receive JWT token
```

### Accounts

```
POST   /api/accounts           Create a new bank account
GET    /api/accounts           Get all accounts for current user
GET    /api/accounts/:id       Get account by ID
```

### Transactions

```
POST   /api/transactions/transfer              Transfer money between accounts
GET    /api/transactions/account/:accountId    Get transaction history
```

---

## Security Highlights

- Passwords hashed with **bcryptjs** (salt rounds: 10)
- JWT tokens verified on every protected route
- Account ownership verified before every operation
- `SELECT FOR UPDATE` prevents race conditions on concurrent transfers
- Idempotency keys block duplicate transfer requests

---

## Architecture

This project follows a **3-layer architecture**:

```
Request → Controller → Service → Repository → Database
```

- **Controller** — Handles HTTP, parses request, sends response
- **Service** — Business logic, rules, validations
- **Repository** — Database access only, no business logic

This separation means you can swap Prisma for raw SQL, or MySQL for PostgreSQL, by only changing the repository layer.

---

## 📝 License

MIT
