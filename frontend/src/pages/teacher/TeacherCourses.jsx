import { useEffect, useState } from "react";

const TeacherCourses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/teacher/courses/TCH102")
      .then(res => res.json())
      .then(data => setCourses(data));
  }, []);

  return (
    <div>
      <h3>Assigned Courses</h3>
      <hr />

      {courses.length === 0 ? (
        <p>No courses assigned.</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Sl No</th>
              <th>Course Code</th>
              <th>Course Name</th>
              <th>Department</th>
              <th>Semester</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{c.courseCode}</td>
                <td>{c.courseName}</td>
                <td>{c.department}</td>
                <td>{c.semester}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TeacherCourses;