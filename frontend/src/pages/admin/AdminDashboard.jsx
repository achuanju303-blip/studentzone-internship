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

const AdminDashboard = ({ onLogout }) => {
  const [active, setActive] = useState("overview");

  // 🔥 NEW: Recent activity state
  const [activities, setActivities] = useState([]);

  // 🔥 Log activity (students / teachers call this)
  const logActivity = (message) => {
    setActivities((prev) => [
      {
        message,
        time: new Date().toLocaleString(),
      },
      ...prev,
    ]);
  };

  const renderPage = () => {
    switch (active) {
      case "students":
        return <AdminStudents logActivity={logActivity} />;
      case "teachers":
        return <AdminTeachers logActivity={logActivity} />;
      case "courses":
        return <AdminCourses />;
      case "assign":
        return <AdminAssignCourse />;
      case "attendance":
        return <AdminAttendance />;
      case "marks":
        return <AdminMarks />;
      case "reports":
        return <AdminReports />;
      case "notifications":
        return <AdminNotifications />;
      default:
        return <AdminOverview activities={activities} />;
    }
  };

  const MenuItem = ({ id, label, icon }) => (
    <p className={active === id ? "active" : ""} onClick={() => setActive(id)}>
      <span className="menu-icon">{icon}</span>
      {label}
    </p>
  );

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h3>Admin Panel</h3>

        <MenuItem id="overview" label="Dashboard" icon="📊" />
        <MenuItem id="students" label="Students" icon="🎓" />
        <MenuItem id="teachers" label="Teachers" icon="👩‍🏫" />
        <MenuItem id="courses" label="Courses" icon="📚" />
        <MenuItem id="assign" label="Assign Course" icon="🧩" />
        <MenuItem id="attendance" label="Attendance" icon="🗓️" />
        <MenuItem id="marks" label="Marks" icon="📝" />
        <MenuItem id="reports" label="Reports" icon="📈" />
        <MenuItem id="notifications" label="Notifications" icon="🔔" />

        <p className="logout" onClick={onLogout}>🚪 Logout</p>
      </aside>

      <main className="admin-content">
        {active === "overview" ? (
          // 🔹 Overview page already handles cards internally
          renderPage()
        ) : (
          // 🔹 Other pages keep admin-card wrapper
          <div className="admin-card">
            {renderPage()}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;