const StudentMarks = () => {
  // Backend-ready marks data (sample)
  const marks = [
    {
      subject: "Computer Networks",
      internal: 28,
      external: 45,
      total: 73,
      result: "Pass",
    },
    {
      subject: "Operating Systems",
      internal: 26,
      external: 48,
      total: 74,
      result: "Pass",
    },
    {
      subject: "Database Management Systems",
      internal: 24,
      external: 42,
      total: 66,
      result: "Pass",
    },
  ];

  return (
    <div>
      <h3>Marks</h3>
      <hr />

      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Subject</th>
            <th>Internal Marks</th>
            <th>External Marks</th>
            <th>Total</th>
            <th>Result</th>
          </tr>
        </thead>

        <tbody>
          {marks.map((item, index) => (
            <tr key={item.subject}>
              <td>{index + 1}</td>
              <td>{item.subject}</td>
              <td>{item.internal}</td>
              <td>{item.external}</td>
              <td>{item.total}</td>
              <td>{item.result}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p style={{ color: "gray", marginTop: "10px" }}>
        *Marks are uploaded by teachers and verified by administrators.
        Students have view-only access.
      </p>
    </div>
  );
};

export default StudentMarks;