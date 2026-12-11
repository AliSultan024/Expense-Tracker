#   Full-Stack Expense Tracker

A full-stack personal finance and expense tracking application built with **Node.js**, **Express**, **PostgreSQL**, **Prisma ORM**, and **React**.

## Features
- **Secure Authentication:** User registration and login powered by `bcrypt` password hashing and 15-minute JWT session tokens.
- **Transaction Management:** Create, view, edit, and delete income and expense entries with user-scoped data isolation.
- **Financial Analytics:** Real-time calculation of total income, total expenses, net balance, and category spending breakdowns using PostgreSQL aggregations and Recharts.
- **Editorial UI:** Built with React, Vite, and Tailwind CSS using an Alabaster Ivory, Imperial Forest Green, and Antique Brass design system.

## Tech Stack
- **Backend:** Node.js, Express.js, PostgreSQL, Prisma ORM, JSON Web Tokens (JWT), bcrypt
- **Frontend:** React, Vite, Tailwind CSS, React Router, Axios, Recharts

## Local Setup

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env   # Add your PostgreSQL DATABASE_URL and JWT_SECRET
npx prisma migrate dev
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
