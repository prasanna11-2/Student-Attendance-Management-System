# Student Attendance Management System - Frontend

## 📌 Project Overview

The Student Attendance Management System is a MERN Stack web application that helps educational institutions manage student attendance digitally. This frontend provides an intuitive interface for administrators and teachers to manage students, mark attendance, view reports, and monitor attendance statistics.

---

## 🚀 Features

- User Login
- JWT Authentication
- Protected Routes
- Dashboard with Attendance Statistics
- Student Management (Add, Edit, Delete, View)
- Attendance Management
- Attendance Reports
- Student Profile with Attendance History
- Responsive User Interface

---

## 🛠️ Technologies Used

- React.js
- React Router DOM
- Axios
- Bootstrap 5
- JavaScript (ES6)
- HTML5
- CSS3

---

## 📂 Project Structure

```
student-attendance-frontend
│
├── public
├── src
│   ├── components
│   ├── pages
│   ├── services
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
├── vite.config.js
└── README.md
```

---

## 🔑 Authentication

- User logs in using email and password.
- JWT token is stored in Local Storage.
- Axios automatically sends the token with protected API requests.
- Users without a valid token are redirected to the Login page.

---

## 📱 Modules

### Login
- Secure user login
- JWT authentication

### Dashboard
- Total Students
- Present Students
- Absent Students
- Attendance Percentage

### Students
- Add Student
- Edit Student
- Delete Student
- View Student Details

### Attendance
- Mark Attendance
- Update Attendance
- Delete Attendance

### Attendance Reports
- Search Students
- Filter by Attendance Status
- View Individual Student Attendance History

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/prasanna11-2/student-attendance-frontend.git
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

---

## 🔗 Backend Repository

The backend for this project is available at:

https://github.com/prasanna11-2/student-attendance-backend

---

## 👨‍💻 Developed By

**S.Lakshmi Prasanna**