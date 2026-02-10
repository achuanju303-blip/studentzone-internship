const AdminOverview = ({ activities = [] }) => {
  const dummyActivities = [
    { text: "Teacher Anita Das blocked", time: "Today, 09:45 AM" },
    { text: "Student Vishnu Raj unblocked", time: "Today, 09:30 AM" },
    { text: "Student Rahul Menon deleted", time: "Yesterday, 06:10 PM" },
  ];

  const finalActivities =
    activities.length > 0 ? activities : dummyActivities;

  return (
    <>
      {/* ===== MAIN OVERVIEW CARD ===== */}
      <div className="admin-card">
        <h2>Dashboard Overview</h2>
        <p>Total Students: <b>120</b></p>
        <p>Total Teachers: <b>15</b></p>
        <p>Departments: <b>4</b></p>
        <p>
          Status: <span className="status active">Active</span>
        </p>
      </div>

      {/* ===== RECENT ACTIVITY (SEPARATE CARD) ===== */}
      <div className="admin-card" style={{ marginTop: "20px" }}>
        <h3>Recent Activity</h3>

        <ul className="activity-list">
          {finalActivities.map((a, i) => (
            <li key={i}>
              <b>{a.text}</b>
              <br />
              <small className="muted">{a.time}</small>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default AdminOverview;