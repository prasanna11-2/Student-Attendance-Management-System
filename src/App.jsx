import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Teachers from "./pages/Teachers";
import Attendance from "./pages/Attendance";
import Reports from "./pages/Reports";
import AttendanceReports from "./pages/AttendanceReports";
import StudentProfile from "./pages/StudentProfile";

import ProtectedRoute from "./components/ProtectedRoute";


function App() {

  return (

    <BrowserRouter>

      <Routes>


        {/* Public Route */}

        <Route 
          path="/" 
          element={<Login />} 
        />



        {/* Protected Routes */}


        <Route

          path="/dashboard"

          element={

            <ProtectedRoute>

              <Dashboard />

            </ProtectedRoute>

          }

        />




        <Route

          path="/students"

          element={

            <ProtectedRoute>

              <Students />

            </ProtectedRoute>

          }

        />




        <Route

          path="/teachers"

          element={

            <ProtectedRoute>

              <Teachers />

            </ProtectedRoute>

          }

        />




        <Route

          path="/attendance"

          element={

            <ProtectedRoute>

              <Attendance />

            </ProtectedRoute>

          }

        />




        <Route

          path="/reports"

          element={

            <ProtectedRoute>

              <Reports />

            </ProtectedRoute>

          }

        />




        <Route

          path="/attendance-reports"

          element={

            <ProtectedRoute>

              <AttendanceReports />

            </ProtectedRoute>

          }

        />




        <Route

          path="/student-profile/:id"

          element={

            <ProtectedRoute>

              <StudentProfile />

            </ProtectedRoute>

          }

        />



      </Routes>


    </BrowserRouter>

  );

}


export default App;