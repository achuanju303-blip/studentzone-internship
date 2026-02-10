import { useState } from "react";

import TeacherProfile from "./TeacherProfile";
import TeacherCourses from "./TeacherCourses";
import TeacherStudents from "./TeacherStudents";
import TeacherAttendance from "./TeacherAttendance";
import TeacherMarks from "./TeacherMarks";
import TeacherReports from "./TeacherReports";
import TeacherNotifications from "./TeacherNotifications";
import TeacherSendNotification from "./TeacherSendNotification";

const TeacherDashboard = ({ onLogout }) => {
  const [active, setActive] = useState("profile");

  const menuItems = [
    { key: "profile", label: "My Profile" },
    { key: "courses", label: "Assigned Courses" },
    { key: "students", label: "Student List" },
    { key: "attendance", label: "Mark Attendance" },
    { key: "marks", label: "Upload Marks" },
    { key: "reports", label: "Reports" },
    { key: "notifications", label: "Notifications" },
    { key: "sendNotification", label: "Send Notification" },
  ];

  const renderContent = () => {
    switch (active) {
      case "profile":
        return <TeacherProfile />;
      case "courses":
        return <TeacherCourses />;
      case "students":
        return <TeacherStudents />;
      case "attendance":
        return <TeacherAttendance />;
      case "marks":
        return <TeacherMarks />;
      case "reports":
        return <TeacherReports />;
      case "notifications":
        return <TeacherNotifications />;
      case "sendNotification":
        return <TeacherSendNotification />;
      default:
        return <TeacherProfile />;
    }
  };

  return (
    <div className="dashboard">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h3>Teacher Panel</h3>

        {menuItems.map((item) => (
          <p
            key={item.key}
            className={active === item.key ? "active" : ""}
            onClick={() => setActive(item.key)}
          >
            {item.label}
          </p>
        ))}

        <p className="logout" onClick={onLogout}>
          Logout
        </p>
      </aside>

      {/* CONTENT */}
      <main className="dashboard-content">
        <div className="content-card">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default TeacherDashboard;