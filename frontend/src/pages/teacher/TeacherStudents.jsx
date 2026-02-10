const TeacherStudents = () => {
  // Backend-ready student list with status
  const students = [
    {
      rollNo: "CS21A01",
      name: "Rahul Menon",
      attendanceUpdated: true,
      marksUpdated: true,
    },
    {
      rollNo: "CS21A02",
      name: "Anu Krishnan",
      attendanceUpdated: true,
      marksUpdated: false,
    },
    {
      rollNo: "CS21A03",
      name: "Vishnu Raj",
      attendanceUpdated: false,
      marksUpdated: false,
    },
  ];

  return (
    <div>
      <h3>Student List</h3>
      <hr />

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Roll No</th>
            <th>Name</th>
            <th>Attendance Status</th>
            <th>Marks Status</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s, i) => (
            <tr key={s.rollNo}>
              <td>{i + 1}</td>
              <td>{s.rollNo}</td>
              <td>{s.name}</td>
              <td style={{ color: s.attendanceUpdated ? "green" : "red" }}>
                {s.attendanceUpdated ? "Updated" : "Pending"}
              </td>
              <td style={{ color: s.marksUpdated ? "green" : "red" }}>
                {s.marksUpdated ? "Updated" : "Pending"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p style={{ color: "gray", marginTop: "10px" }}>
        *This page allows teachers to monitor attendance and marks update status.
      </p>
    </div>
  );
};

export default TeacherStudents;