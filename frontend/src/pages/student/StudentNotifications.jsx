const StudentNotifications = () => {
  // Backend-ready notifications (sample data)
  const notifications = [
    {
      id: 1,
      title: "Internal Exam Schedule",
      message: "Internal exams will start from 20th September.",
      date: "15-09-2026",
    },
    {
      id: 2,
      title: "Assignment Submission",
      message: "DBMS assignment submission deadline is 18th September.",
      date: "14-09-2026",
    },
    {
      id: 3,
      title: "Holiday Notice",
      message: "College will remain closed on 16th September due to maintenance.",
      date: "13-09-2026",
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
        *Notifications are issued by the administration and faculty.
        Students have read-only access.
      </p>
    </div>
  );
};

export default StudentNotifications;