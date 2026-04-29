# 📋 LeaveDeskManager

A full-stack Employee Leave Management System built with **React**, **React Router**, **Node.js/Express**, and **MongoDB**.

---

## 🏗️ Project Structure

```
leavedesk/
├── backend/                   # Node.js + Express API
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── middleware/
│   │   └── authMiddleware.js  # JWT auth, role guards
│   ├── models/
│   │   ├── User.js            # User schema (Mongoose)
│   │   └── Leave.js           # Leave request schema
│   ├── routes/
│   │   ├── authRoutes.js      # /api/auth/*
│   │   ├── leaveRoutes.js     # /api/leaves/*
│   │   └── userRoutes.js      # /api/users/*
│   ├── seed.js                # Demo data seeder
│   ├── server.js              # Express entry point
│   ├── .env                   # Environment variables
│   └── package.json
│
└── frontend/                  # React App
    ├── public/
    │   └── index.html
    └── src/
        ├── components/
        │   ├── Navbar.js      # CLASS COMPONENT (with router hooks wrapper)
        │   ├── PrivateRoute.js # Function component - route guard
        │   └── LeaveCard.js   # Function component - leave display
        ├── context/
        │   └── AuthContext.js # Global auth state (useContext)
        ├── pages/
        │   ├── Login.js       # Function component
        │   ├── Register.js    # Function component
        │   ├── Dashboard.js   # Function component - stats + overview
        │   ├── ApplyLeave.js  # CLASS COMPONENT
        │   ├── MyLeaves.js    # Function component
        │   ├── ManageLeaves.js # CLASS COMPONENT - manager view
        │   ├── Employees.js   # Function component - admin panel
        │   └── Profile.js     # CLASS COMPONENT
        ├── utils/
        │   └── api.js         # Axios API utilities
        ├── App.js             # React Router setup
        ├── App.css            # Global styles
        └── index.js           # Entry point
```

---

## ⚙️ Features

### Employee Features
- ✅ Apply for Casual, Sick, Earned, or Unpaid leave
- ✅ Half-day leave support (morning/afternoon)
- ✅ View leave balance in real-time
- ✅ Track leave request status (Pending / Approved / Rejected)
- ✅ Cancel pending leave requests
- ✅ Update profile and password

### Manager/Admin Features
- ✅ View all employee leave requests
- ✅ Approve or Reject leaves with comments
- ✅ Auto-deduct leave balance on approval
- ✅ Filter by status (pending, approved, rejected)
- ✅ View leave statistics and team overview
- ✅ Manage all employees

### Admin-Only Features
- ✅ Edit employee leave balances
- ✅ Change employee roles (employee → manager → admin)

---

## 🚀 Setup & Running

### Prerequisites
- Node.js 16+
- MongoDB (local or MongoDB Atlas)
- npm or yarn

---

### Step 1: Backend Setup

```bash
cd leavedesk/backend
npm install
```

Edit `.env` if needed:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/leavedesk
JWT_SECRET=leavedesk_super_secret_key_2024
```

Seed demo data:
```bash
node seed.js
```

Start backend:
```bash
npm run dev      # Development (nodemon)
# or
npm start        # Production
```

Backend runs at: **http://localhost:5000**

---

### Step 2: Frontend Setup

```bash
cd leavedesk/frontend
npm install
npm start
```

Frontend runs at: **http://localhost:3000**

The `"proxy": "http://localhost:5000"` in `package.json` automatically forwards API calls.

---

## 🔑 Demo Accounts

| Role     | Email                     | Password |
|----------|---------------------------|----------|
| Admin    | admin@leavedesk.com       | admin123 |
| Manager  | manager@leavedesk.com     | admin123 |
| Employee | emp@leavedesk.com         | admin123 |
| Employee | priya@leavedesk.com       | admin123 |
| Employee | arjun@leavedesk.com       | admin123 |

---

## 🛠️ API Endpoints

### Auth
| Method | Endpoint              | Description        |
|--------|-----------------------|--------------------|
| POST   | /api/auth/register    | Register user      |
| POST   | /api/auth/login       | Login              |
| GET    | /api/auth/me          | Get current user   |
| PUT    | /api/auth/profile     | Update profile     |

### Leaves
| Method | Endpoint                   | Role         |
|--------|----------------------------|--------------|
| POST   | /api/leaves                | Employee+    |
| GET    | /api/leaves/my             | Employee+    |
| GET    | /api/leaves/all            | Manager+     |
| GET    | /api/leaves/stats          | Manager+     |
| PUT    | /api/leaves/:id/review     | Manager+     |
| PUT    | /api/leaves/:id/cancel     | Employee     |

### Users
| Method | Endpoint                   | Role   |
|--------|----------------------------|--------|
| GET    | /api/users                 | Manager+ |
| PUT    | /api/users/:id/balance     | Admin  |
| PUT    | /api/users/:id/role        | Admin  |

---

## 🧩 React Concepts Used

| Concept               | Where Used                              |
|-----------------------|-----------------------------------------|
| **Function Components** | Dashboard, MyLeaves, Login, Register, Employees, LeaveCard, PrivateRoute |
| **Class Components**  | Navbar, ApplyLeave, ManageLeaves, Profile |
| **React Router v6**   | App.js — BrowserRouter, Routes, Route, Navigate, NavLink |
| **useNavigate**       | Injected into class components via wrapper |
| **useContext**        | AuthContext consumed in all pages       |
| **useState**          | Local state in all function components  |
| **useEffect**         | Data fetching in Dashboard, MyLeaves, Employees |
| **Context API**       | AuthContext for global auth state       |
| **Protected Routes**  | PrivateRoute with roles prop            |

---

## 🌐 MongoDB Atlas Setup (Cloud)

1. Go to [https://cloud.mongodb.com](https://cloud.mongodb.com)
2. Create a free cluster
3. Click **Connect → Drivers → Node.js**
4. Copy connection string
5. Update `.env`:
```env
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/leavedesk
```

---

## 📦 Tech Stack

| Layer    | Technology          |
|----------|---------------------|
| Frontend | React 18, React Router v6 |
| State    | Context API, useState, useEffect |
| Backend  | Node.js, Express    |
| Database | MongoDB + Mongoose  |
| Auth     | JWT + bcryptjs      |
| HTTP     | Axios               |
| Toasts   | react-hot-toast     |
