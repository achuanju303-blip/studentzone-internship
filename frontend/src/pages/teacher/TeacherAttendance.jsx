const TeacherAttendance = () => {
  const students = [
    { rollNo: "CS21A01", name: "Rahul Menon" },
    { rollNo: "CS21A02", name: "Anu Krishnan" },
    { rollNo: "CS21A03", name: "Vishnu Raj" },
  ];

  return (
    <div>
      <h3>Mark Attendance</h3>
      <hr />

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Present</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.rollNo}>
              <td>{s.rollNo}</td>
              <td>{s.name}</td>
              <td>
                <input type="checkbox" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p style={{ color: "gray" }}>
        *Attendance submission will be saved in the database (backend phase).
      </p>
    </div>
  );
};

export default TeacherAttendance;