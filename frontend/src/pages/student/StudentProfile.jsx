const StudentProfile = () => {
  // Backend-ready student data (sample user)
  const student = {
    name: "Rahul Menon",
    rollNo: "CS21A45",
    email: "rahul.menon@example.com",
    department: "Computer Science",
    semester: "4",
  };

  return (
    <div>
      <h3>My Profile</h3>
      <hr />

      <p><b>Name:</b> {student.name}</p>
      <p><b>Roll Number:</b> {student.rollNo}</p>
      <p><b>Email:</b> {student.email}</p>
      <p><b>Department:</b> {student.department}</p>
      <p><b>Semester:</b> {student.semester}</p>

      <p style={{ color: "gray" }}>
        *Profile details are read-only
      </p>
    </div>
  );
};

export default StudentProfile;