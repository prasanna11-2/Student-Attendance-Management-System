import { BrowserRouter, Routes, Route } from "react-router-dom";


import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";

import Students from "./pages/Students";

import Teachers from "./pages/Teachers";

import Attendance from "./pages/Attendance";

import Reports from "./pages/Reports";

import AttendanceReports from "./pages/AttendanceReports";

import StudentProfile from "./pages/StudentProfile";

import MyAttendance from "./pages/MyAttendance";


import ProtectedRoute from "./components/ProtectedRoute";





function App(){


return(


<BrowserRouter>


<Routes>





{/* PUBLIC */}

<Route

path="/"

element={<Login />}

/>








{/* =====================
    ALL USERS
===================== */}



<Route

path="/dashboard"

element={


<ProtectedRoute

roles={[

"Admin",

"Teacher",

"Student"

]}

>


<Dashboard />


</ProtectedRoute>


}

/>









{/* =====================
    ADMIN ONLY
===================== */}



<Route

path="/students"

element={


<ProtectedRoute

roles={[

"Admin"

]}

>


<Students />


</ProtectedRoute>


}

/>







<Route

path="/teachers"

element={


<ProtectedRoute

roles={[

"Admin"

]}

>


<Teachers />


</ProtectedRoute>


}

/>









{/* =====================
    ADMIN + TEACHER
===================== */}



<Route

path="/attendance"

element={


<ProtectedRoute

roles={[

"Admin",

"Teacher"

]}

>


<Attendance />


</ProtectedRoute>


}

/>







<Route

path="/attendance-reports"

element={


<ProtectedRoute

roles={[

"Admin",

"Teacher"

]}

>


<AttendanceReports />


</ProtectedRoute>


}

/>







<Route

path="/reports"

element={


<ProtectedRoute

roles={[

"Admin",

"Teacher"

]}

>


<Reports />


</ProtectedRoute>


}

/>









{/* =====================
    STUDENT ONLY
===================== */}



<Route

path="/student-profile"

element={


<ProtectedRoute

roles={[

"Student"

]}

>


<StudentProfile />


</ProtectedRoute>


}

/>







<Route

path="/my-attendance"

element={


<ProtectedRoute

roles={[

"Student"

]}

>


<MyAttendance />


</ProtectedRoute>


}

/>







</Routes>


</BrowserRouter>


);


}



export default App;