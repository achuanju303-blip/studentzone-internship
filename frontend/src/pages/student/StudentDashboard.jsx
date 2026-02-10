import { useState } from "react";
import StudentProfile from "./StudentProfile";
import StudentCourses from "./StudentCourses";
import StudentAttendance from "./StudentAttendance";
import StudentMarks from "./StudentMarks";
import StudentNotifications from "./StudentNotifications";

import "../../styles/student.css"; // ✅ student css only

const StudentDashboard = ({ onLogout }) => {
  const [active, setActive] = useState("profile");

  return (
    <div className="student-layout">
      {/* Sidebar */}
      <div className="student-sidebar">
        <h3>Student Panel</h3>

        <p onClick={() => setActive("profile")}>Profile</p>
        <p onClick={() => setActive("courses")}>Courses</p>
        <p onClick={() => setActive("attendance")}>Attendance</p>
        <p onClick={() => setActive("marks")}>Marks</p>
        <p onClick={() => setActive("notifications")}>Notifications</p>

        <p className="logout" onClick={onLogout}>Logout</p>
      </div>

      {/* Content */}
      <div className="student-content">
        {active === "profile" && <StudentProfile />}
        {active === "courses" && <StudentCourses />}
        {active === "attendance" && <StudentAttendance />}
        {active === "marks" && <StudentMarks />}
        {active === "notifications" && <StudentNotifications />}
      </div>
    </div>
  );
};

export default StudentDashboard;