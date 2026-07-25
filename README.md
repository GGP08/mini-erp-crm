# Mini ERP + CRM Operations Portal

A full-stack ERP and CRM operations portal designed for wholesale and distribution businesses to manage customers, products, orders, follow-ups, and role-based operations from a centralized web application.

## 🚀 Live Application

**Frontend:**
https://mini-erp-ly7u5z87t-mini-erp-crm1.vercel.app/

**Backend API:**
https://mini-erp-crm-ppjp.onrender.com

**GitHub Repository:**
https://github.com/GGP08/mini-erp-crm

---

## 📌 Project Overview

The Mini ERP + CRM Operations Portal provides a centralized system for managing day-to-day business operations.

The application supports role-based access for different departments, including:

* Administration
* Sales
* Warehouse
* Accounts

The system is built with a modern full-stack architecture using React, TypeScript, Node.js, Express.js, Prisma ORM, and PostgreSQL.

---

## ✨ Features

### 🔐 Authentication

* User login with email and password
* Password hashing using bcrypt
* JWT-based authentication
* Role-based user access

### 👥 Customer Management

* Add customers
* View customer details
* Update customer information
* Delete customers

### 📦 Product Management

* Manage product records
* Track product information
* Manage inventory-related data

### 🛒 Order Management

* Create and manage orders
* Track order details
* Manage order status

### 📞 Follow-up Management

* Track customer follow-ups
* Manage follow-up status
* Maintain customer communication records

### 📊 Dashboard

* Centralized operational overview
* Role-based access to business modules
* Easy navigation between business operations

---

## 👤 Demo Credentials

The application includes the following demo users:

| Role      | Email                                         | Password    |
| --------- | --------------------------------------------- | ----------- |
| Admin     | [admin@erp.com](mailto:admin@erp.com)         | Password123 |
| Sales     | [sales@example.com](mailto:sales@example.com)         | Password123 |
| Warehouse | [warehouse@example.com](mailto:warehouse@example.com) | Password123 |
| Accounts  | [accounts@example.com](mailto:accounts@example.com)   | Password123 |

---

## 🏗️ System Architecture

```text
┌─────────────────────────┐
│                         │
│     React Frontend      │
│       (Vercel)          │
│                         │
└────────────┬────────────┘
             │
             │ REST API
             ▼
┌─────────────────────────┐
│                         │
│    Node.js + Express    │
│       (Render)          │
│                         │
└────────────┬────────────┘
             │
             │ Prisma ORM
             ▼
┌─────────────────────────┐
│                         │
│   PostgreSQL Database   │
│         (Neon)          │
│                         │
└─────────────────────────┘
```

---

## 🛠️ Tech Stack

### Frontend

* React
* TypeScript
* Vite
* HTML
* CSS
* Axios

### Backend

* Node.js
* Express.js
* TypeScript
* REST APIs
* JWT Authentication
* bcryptjs

### Database

* PostgreSQL
* Prisma ORM
* Neon PostgreSQL

### Deployment

* Vercel — Frontend
* Render — Backend
* Neon — Database

### Development Tools

* Git
* GitHub
* VS Code
* npm

---

## 📁 Project Structure

```text
mini-erp-crm/
│
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   │
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   └── server.ts
│   │
│   ├── package.json
│   ├── tsconfig.json
│   └── prisma.config.ts
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Customers.tsx
│   │   └── ...
│   │
│   ├── package.json
│   └── vite.config.ts
│
├── .gitignore
└── README.md
```

---

## ⚙️ Local Setup

### 1. Clone the Repository

```bash
git clone https://github.com/GGP08/mini-erp-crm.git
cd mini-erp-crm
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory:

```env
DATABASE_URL=your_postgresql_database_url
JWT_SECRET=your_jwt_secret
PORT=5000
```

Generate the Prisma Client:

```bash
npx prisma generate
```

Run database migrations:

```bash
npx prisma migrate dev
```

Seed the database with demo users:

```bash
npx prisma db seed
```

Start the backend development server:

```bash
npm run dev
```

The backend runs on:

```text
http://localhost:5000
```

---

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at the local Vite URL shown in the terminal, usually:

```text
http://localhost:5173
```

---

## 🔑 Environment Variables

### Backend

| Variable       | Description                            |
| -------------- | -------------------------------------- |
| `DATABASE_URL` | PostgreSQL database connection string  |
| `JWT_SECRET`   | Secret key used for JWT authentication |
| `PORT`         | Backend server port                    |

### Security Note

Environment variables containing database credentials and secret keys should never be committed to GitHub.

The `.env` file is excluded using `.gitignore`.

---

## 🔄 API Architecture

The frontend communicates with the backend through REST APIs.

```text
Frontend
   │
   │ HTTP Requests
   ▼
Express REST API
   │
   │ Prisma ORM
   ▼
PostgreSQL Database
```

Authentication uses:

```text
User Login
    ↓
Password Verification
    ↓
JWT Token Generation
    ↓
Token Stored in Client
    ↓
Authenticated API Requests
```

---

## ☁️ Deployment

### Frontend

The React frontend is deployed on:

**Vercel**

```text
https://mini-erp-ly7u5z87t-mini-erp-crm1.vercel.app/
```

### Backend

The Node.js and Express backend is deployed on:

**Render**

```text
https://mini-erp-crm-ppjp.onrender.com
```

### Database

The PostgreSQL database is hosted on:

**Neon**

---

## 🧪 Testing

The application was tested for:

* User authentication
* Role-based login
* Customer management
* Product management
* Order management
* Follow-up management
* Frontend-backend communication
* Database persistence
* Production deployment

---

## 🔒 Security

* Passwords are hashed using bcrypt
* JWT is used for authentication
* Database credentials are stored using environment variables
* Sensitive configuration is excluded from version control
* API authentication is handled using protected routes

---

## 👨‍💻 Author

**Gangadhari Gnana Prasanna**

B.Tech Computer Science and Engineering

GitHub:
https://github.com/GGP08

---

## 📄 License

This project was developed as a full-stack ERP and CRM application for educational and demonstration purposes.
