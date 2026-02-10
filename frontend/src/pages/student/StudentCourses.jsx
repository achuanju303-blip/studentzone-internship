const StudentCourses = () => {
  // Backend-ready enrolled courses (sample data)
  const courses = [
    {
      code: "CS401",
      name: "Computer Networks",
      semester: 4,
      credits: 4,
    },
    {
      code: "CS402",
      name: "Operating Systems",
      semester: 4,
      credits: 4,
    },
    {
      code: "CS403",
      name: "Database Management Systems",
      semester: 4,
      credits: 3,
    },
  ];

  return (
    <div>
      <h3>Enrolled Courses</h3>
      <hr />

      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>Sl No</th>
            <th>Course Code</th>
            <th>Course Name</th>
            <th>Semester</th>
            <th>Credits</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((course, index) => (
            <tr key={course.code}>
              <td>{index + 1}</td>
              <td>{course.code}</td>
              <td>{course.name}</td>
              <td>{course.semester}</td>
              <td>{course.credits}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p style={{ color: "gray", marginTop: "10px" }}>
        *Courses are assigned by the administration. Students have view-only access.
      </p>
    </div>
  );
};

export default StudentCourses;