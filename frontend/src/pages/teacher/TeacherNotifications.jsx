const TeacherNotifications = () => {
  // Backend-ready notifications (sample)
  const notifications = [
    {
      id: 1,
      title: "Marks Submission Deadline",
      message: "Please submit internal marks before 25th September.",
      date: "18-09-2026",
    },
    {
      id: 2,
      title: "Exam Duty Assignment",
      message: "You are assigned for internal exam duty on 22nd September.",
      date: "17-09-2026",
    },
    {
      id: 3,
      title: "Staff Meeting",
      message: "Department meeting scheduled at 3 PM tomorrow.",
      date: "16-09-2026",
    },
  ];

  return (
    <div>
      <h3>Notifications</h3>
      <hr />

      {notifications.length === 0 ? (
        <p>No notifications available</p>
      ) : (
        notifications.map((note) => (
          <div
            key={note.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <h4>{note.title}</h4>
            <p>{note.message}</p>
            <small>Date: {note.date}</small>
          </div>
        ))
      )}

      <p style={{ color: "gray", marginTop: "10px" }}>
        *Notifications are issued by the administration for faculty members.
      </p>
    </div>
  );
};

export default TeacherNotifications;