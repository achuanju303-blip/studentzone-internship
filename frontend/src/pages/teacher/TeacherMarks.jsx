const TeacherMarks = () => {
  const students = [
    { rollNo: "CS21A01", name: "Rahul Menon" },
    { rollNo: "CS21A02", name: "Anu Krishnan" },
  ];

  return (
    <div>
      <h3>Upload Marks</h3>
      <hr />

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Internal Marks</th>
            <th>External Marks</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.rollNo}>
              <td>{s.rollNo}</td>
              <td>{s.name}</td>
              <td>
                <input type="number" />
              </td>
              <td>
                <input type="number" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p style={{ color: "gray" }}>
        *Marks will be stored after backend integration.
      </p>
    </div>
  );
};

export default TeacherMarks;