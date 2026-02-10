import { useState } from "react";

const AdminTeachers = () => {
  const [teachers, setTeachers] = useState([
    {
      name: "Rahul Menon",
      id: "T101",
      dept: "Computer Science",
      status: "active",
    },
    {
      name: "Anita Das",
      id: "T102",
      dept: "Electronics",
      status: "active",
    },
    {
      name: "Suresh Kumar",
      id: "T103",
      dept: "Mechanical",
      status: "blocked",
    },
  ]);

  // Block / Unblock teacher
  const toggleStatus = (index) => {
    const updated = [...teachers];
    updated[index].status =
      updated[index].status === "active" ? "blocked" : "active";
    setTeachers(updated);
  };

  // Delete teacher
  const deleteTeacher = (index) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this teacher?"
    );
    if (!confirmDelete) return;

    const updated = teachers.filter((_, i) => i !== index);
    setTeachers(updated);
  };

  return (
    <div>
      <h2>Teachers List</h2>
      <p className="muted">
        View, block/unblock or delete registered teachers
      </p>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Name</th>
            <th>Staff ID</th>
            <th>Department</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {teachers.length === 0 ? (
            <tr>
              <td colSpan="6" className="center muted">
                No teachers available
              </td>
            </tr>
          ) : (
            teachers.map((t, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{t.name}</td>
                <td>{t.id}</td>
                <td>{t.dept}</td>
                <td>
                  <span className={`status ${t.status}`}>
                    {t.status === "active" ? "Active" : "Blocked"}
                  </span>
                </td>
                <td>
                  <button
                    className={`btn small action-btn ${
                      t.status === "active" ? "warn" : "success"
                    }`}
                    onClick={() => toggleStatus(i)}
                  >
                    {t.status === "active" ? "Block" : "Unblock"}
                  </button>

                  <button
                    className="btn small danger action-btn"
                    onClick={() => deleteTeacher(i)}
                    style={{ marginLeft: "8px" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminTeachers;