import { useState } from "react";

const AdminAssignCourse = () => {
  const [teacher, setTeacher] = useState("");
  const [course, setCourse] = useState("");

  return (
    <div className="card">
      <h2>Assign Course</h2>

      <select onChange={(e) => setTeacher(e.target.value)}>
        <option value="">Select Teacher</option>
        <option>Rahul Menon</option>
        <option>Anita Das</option>
      </select>

      <select onChange={(e) => setCourse(e.target.value)}>
        <option value="">Select Course</option>
        <option>Computer Networks</option>
        <option>OS</option>
      </select>

      <button>Assign</button>
    </div>
  );
};

export default AdminAssignCourse;