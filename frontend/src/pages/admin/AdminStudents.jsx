import { useState } from "react";
import "../../styles/admin.css";

const AdminStudents = ({ addActivity }) => {
  const [students, setStudents] = useState([
    {
      name: "Rahul Menon",
      roll: "CS21A01",
      dept: "Computer Science",
      sem: 4,
      status: "active",
    },
    {
      name: "Anu Krishnan",
      roll: "CS21A02",
      dept: "Computer Science",
      sem: 4,
      status: "active",
    },
    {
      name: "Vishnu Raj",
      roll: "CS21A03",
      dept: "Computer Science",
      sem: 4,
      status: "blocked",
    },
  ]);

  const toggleStatus = (index) => {
    const updated = [...students];
    const student = updated[index];

    student.status =
      student.status === "active" ? "blocked" : "active";

    setStudents(updated);

    // 🔥 Activity log
    addActivity(
      `Student ${student.name} ${
        student.status === "blocked" ? "blocked" : "unblocked"
      }`
    );
  };

  const deleteStudent = (index) => {
    const student = students[index];

    if (!window.confirm(`Delete ${student.name}?`)) return;

    setStudents(students.filter((_, i) => i !== index));

    // 🔥 Activity log
    addActivity(`Student ${student.name} deleted`);
  };

  return (
    <div>
      <h2>Students List</h2>
      <p className="muted">
        View, block/unblock or delete registered students
      </p>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Name</th>
            <th>Roll No</th>
            <th>Department</th>
            <th>Semester</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{s.name}</td>
              <td>{s.roll}</td>
              <td>{s.dept}</td>
              <td>{s.sem}</td>
              <td>
                <span className={`status ${s.status}`}>
                  {s.status === "active" ? "Active" : "Blocked"}
                </span>
              </td>
              <td>
                <button
                  className={`btn small action-btn ${
                    s.status === "active" ? "warn" : "success"
                  }`}
                  onClick={() => toggleStatus(i)}
                >
                  {s.status === "active" ? "Block" : "Unblock"}
                </button>

                <button
                  className="btn small danger action-btn"
                  style={{ marginLeft: "8px" }}
                  onClick={() => deleteStudent(i)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminStudents;