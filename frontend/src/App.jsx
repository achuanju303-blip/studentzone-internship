import { useState } from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import StudentDashboard from "./pages/student/StudentDashboard";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";

// 🔴 TEMPORARY ADMIN MODE SWITCH
// true  -> Admin Login direct
// false -> Normal Home page
const ADMIN_MODE = true;
function App() {
  const [page, setPage] = useState(
    ADMIN_MODE ? "adminLogin" : "home"
  );
  const [role, setRole] = useState("");

  const handleLogout = () => {
    setRole("");
    setPage("home");
  };

  return (
    <div>
      {/* HOME (Student / Teacher) */}
      {page === "home" && (
        <Home
          goToLogin={() => setPage("login")}
        />
      )}

      {/* LOGIN */}
      {page === "login" && (
        <Login
          onLogin={(selectedRole) => {
            setRole(selectedRole);
            setPage("dashboard");
          }}
          goToRegister={() => setPage("register")}
        />
      )}

      {/* REGISTER */}
      {page === "register" && (
        <Register goToLogin={() => setPage("login")} />
      )}

      {/* STUDENT DASHBOARD */}
      {page === "dashboard" && role === "Student" && (
        <StudentDashboard onLogout={handleLogout} />
      )}

      {/* TEACHER DASHBOARD */}
      {page === "dashboard" && role === "Teacher" && (
        <TeacherDashboard onLogout={handleLogout} />
      )}

      {/* ADMIN LOGIN (TEMPORARY ACCESS) */}
      {page === "adminLogin" && (
        <AdminLogin
          onAdminLogin={() => setPage("adminDashboard")}
        />
      )}

      {/* ADMIN DASHBOARD */}
      {page === "adminDashboard" && (
        <AdminDashboard onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;