const TeacherProfile = () => {
  // Backend-ready dummy data
  const teacher = {
    name: "Rahul Menon",
    staffId: "TCH102",
    email: "rahul.menon@college.com",
    department: "Computer Science",
    designation: "Assistant Professor",
    subjects: [
      "Computer Networks",
      "Operating Systems",
    ],
  };

  return (
    <div className="profile-box">
      <h3>My Profile</h3>
      <hr />

      <p><b>Name:</b> {teacher.name}</p>
      <p><b>Staff ID:</b> {teacher.staffId}</p>
      <p><b>Email:</b> {teacher.email}</p>
      <p><b>Department:</b> {teacher.department}</p>
      <p><b>Designation:</b> {teacher.designation}</p>

      <p><b>Assigned Subjects:</b></p>
      <ul>
        {teacher.subjects.map((sub, index) => (
          <li key={index}>{sub}</li>
        ))}
      </ul>

      <p style={{ color: "gray", marginTop: "10px" }}>
        *Profile details are read-only and managed by the administrator.
      </p>
    </div>
  );
};

export default TeacherProfile;