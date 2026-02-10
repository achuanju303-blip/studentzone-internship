const StudentAttendance = () => {
  // Backend-ready attendance data (sample)
  const attendance = [
    {
      subject: "Computer Networks",
      totalClasses: 45,
      attended: 40,
      percentage: "88%",
    },
    {
      subject: "Operating Systems",
      totalClasses: 42,
      attended: 36,
      percentage: "86%",
    },
    {
      subject: "Database Management Systems",
      totalClasses: 40,
      attended: 35,
      percentage: "87%",
    },
  ];

  return (
    <div>
      <h3>Attendance</h3>
      <hr />

      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Subject</th>
            <th>Total Classes</th>
            <th>Attended</th>
            <th>Attendance %</th>
          </tr>
        </thead>

        <tbody>
          {attendance.map((item, index) => (
            <tr key={item.subject}>
              <td>{index + 1}</td>
              <td>{item.subject}</td>
              <td>{item.totalClasses}</td>
              <td>{item.attended}</td>
              <td>{item.percentage}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p style={{ color: "gray", marginTop: "10px" }}>
        *Attendance is recorded by teachers and monitored by administrators.
        Students have view-only access.
      </p>
    </div>
  );
};

export default StudentAttendance;