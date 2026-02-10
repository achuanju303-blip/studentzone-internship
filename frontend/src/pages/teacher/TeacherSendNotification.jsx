import { useState } from "react";

const TeacherSendNotification = () => {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");

  const handleSend = () => {
    if (!title || !message) {
      alert("All fields are required");
      return;
    }

    const payload = {
      sender: "Teacher",
      receiver: "Student",
      title,
      message,
      date: new Date().toLocaleDateString(),
    };

    console.log("Notification Payload:", payload);

    // Backend later:
    // POST /api/teacher/notify-students

    setSuccess("Notification sent successfully");
    setTitle("");
    setMessage("");
  };

  return (
    <div>
      <h3>Send Notification to Students</h3>
      <hr />

      {success && <p style={{ color: "green" }}>{success}</p>}

      <input
        type="text"
        placeholder="Notification Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br /><br />

      <textarea
        placeholder="Notification Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows="4"
        cols="40"
      />
      <br /><br />

      <button onClick={handleSend}>Send Notification</button>

      <p style={{ color: "gray", marginTop: "10px" }}>
        *Notifications will be delivered to all students.
      </p>
    </div>
  );
};

export default TeacherSendNotification;