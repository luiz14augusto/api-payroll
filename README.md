# 💼 Global Payroll API

A production-ready **NestJS + Prisma** backend that simulates a simplified **Global Payroll** platform.  
Built as a portfolio project to demonstrate modern backend engineering practices:
TypeScript, Prisma ORM, JWT Authentication and Docker-based local development.

---

## ✨ Key Features

- **Multi-tenant architecture** – organizations and employees isolated by `x-org-id` header.
- **Payroll processing** – calculate gross pay, 20 % taxes and generate payslips.
- **Secure authentication** – JWT-based login with seeded admin user.
- **Prisma + PostgreSQL** – type-safe database access and migrations.
- **Docker Compose** – one-command local setup for API and Postgres.
- **OpenAPI/Swagger** – interactive API documentation at `/docs`.

---

## 🏗️ Tech Stack

| Layer            | Technology                                    |
| ---------------- | --------------------------------------------- |
| Language         | [TypeScript](https://www.typescriptlang.org/) |
| Framework        | [NestJS](https://nestjs.com/)                 |
| Database         | [PostgreSQL](https://www.postgresql.org/)     |
| ORM              | [Prisma](https://www.prisma.io/)              |
| Auth             | JWT (with `passport-jwt`)                     |
| Containerization | Docker & Docker Compose                       |
| Testing Tools    | Insomnia / cURL scripts provided              |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js ≥ 20** and **npm**
- **Docker & Docker Compose**

### 1️⃣ Clone and install

```bash
git clone https://github.com/<your-github-user>/deel-payroll-api.git
cd deel-payroll-api
npm install
```
