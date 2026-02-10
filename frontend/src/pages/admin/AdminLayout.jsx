import { useState } from "react";
import "../../styles/admin.css";

import AdminOverview from "./AdminOverview";
import AdminStudents from "./AdminStudents";
import AdminTeachers from "./AdminTeachers";
import AdminCourses from "./AdminCourses";
import AdminAssignCourse from "./AdminAssignCourse";
import AdminAttendance from "./AdminAttendance";
import AdminMarks from "./AdminMarks";
import AdminReports from "./AdminReports";
import AdminNotifications from "./AdminNotifications";

const AdminLayout = ({ onLogout }) => {
  const [active, setActive] = useState("overview");

  const renderPage = () => {
    switch (active) {
      case "students": return <AdminStudents />;
      case "teachers": return <AdminTeachers />;
      case "courses": return <AdminCourses />;
      case "assign": return <AdminAssignCourse />;
      case "attendance": return <AdminAttendance />;
      case "marks": return <AdminMarks />;
      case "reports": return <AdminReports />;
      case "notifications": return <AdminNotifications />;
      default: return <AdminOverview />;
    }
  };

  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <h3>Admin Panel</h3>

        <p onClick={() => setActive("overview")}>Dashboard</p>
        <p onClick={() => setActive("students")}>Students</p>
        <p onClick={() => setActive("teachers")}>Teachers</p>
        <p onClick={() => setActive("courses")}>Courses</p>
        <p onClick={() => setActive("assign")}>Assign Course</p>
        <p onClick={() => setActive("attendance")}>Attendance</p>
        <p onClick={() => setActive("marks")}>Marks</p>
        <p onClick={() => setActive("reports")}>Reports</p>
        <p onClick={() => setActive("notifications")}>Notifications</p>

        <p className="logout" onClick={onLogout}>Logout</p>
      </aside>

      {/* CONTENT */}
      <main className="admin-content">
        {renderPage()}
      </main>
    </div>
  );
};

export default AdminLayout;