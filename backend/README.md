# Student Attendance Management System - Backend

## 📌 Project Overview

This is the backend of the Student Attendance Management System developed using the MERN Stack. It provides REST APIs for managing students, attendance records, dashboard statistics, and user authentication using JWT.

---

## 🚀 Features

- User Registration
- User Login with JWT Authentication
- Password Encryption using bcrypt
- Student CRUD Operations
- Attendance Management
- Attendance Reports
- Individual Student Attendance History
- Dashboard Statistics
- Protected APIs using JWT Middleware
- MongoDB Database Integration

---

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- bcrypt
- dotenv
- CORS

---

## 📂 Project Structure

```
student-attendance-backend
│
├── config
│   └── db.js
│
├── middleware
│   └── authMiddleware.js
│
├── models
│   ├── Attendance.js
│   ├── Student.js
│   └── User.js
│
├── routes
│   ├── attendanceRoutes.js
│   ├── authRoutes.js
│   ├── dashboardRoutes.js
│   └── studentRoutes.js
│
├── .gitignore
├── package.json
├── server.js
└── README.md
```

---

## 🔑 Authentication

The application uses JWT (JSON Web Token) for authentication.

After successful login:

- JWT Token is generated
- Token is stored in Local Storage (Frontend)
- Token is sent with every protected API request
- Backend verifies the token before processing the request

---

## 📡 API Endpoints

### Authentication

| Method | Endpoint |
|---------|----------|
| POST | /api/auth/register |
| POST | /api/auth/login |

### Students

| Method | Endpoint |
|---------|----------|
| GET | /api/students |
| GET | /api/students/:id |
| POST | /api/students |
| PUT | /api/students/:id |
| DELETE | /api/students/:id |

### Attendance

| Method | Endpoint |
|---------|----------|
| GET | /api/attendance |
| GET | /api/attendance/student/:id |
| GET | /api/attendance/report/all |
| POST | /api/attendance |
| PUT | /api/attendance/:id |
| DELETE | /api/attendance/:id |

### Dashboard

| Method | Endpoint |
|---------|----------|
| GET | /api/dashboard |

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/prasanna11-2/student-attendance-backend.git
```

Install dependencies:

```bash
npm install
```

Create a `.env` file with:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Start the server:

```bash
npm run dev
```

---

## 📷 Screenshots

Screenshots of the application can be added here.

- Login Page
- Dashboard
- Students Page
- Attendance Page
- Attendance Reports
- Student Profile

---

## 👨‍💻 Developed By

**S.Lakshmi Prasanna**