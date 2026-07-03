export default function StudentDashboard() {
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const registrations =
    JSON.parse(
      localStorage.getItem("registrations")
    ) || [];

  const feedbacks =
    JSON.parse(
      localStorage.getItem("feedbacks")
    ) || [];

  const myCourses = registrations.filter(
    (item) =>
      item.studentId === currentUser?.id
  );

  const myFeedbacks = feedbacks.filter(
    (item) =>
      item.studentId === currentUser?.id
  );

  return (
    <div>

      {/* HERO SECTION */}

      <div className="hero-banner">
        <h1>
          Welcome Back,
          {" "}
          {currentUser?.name}
          👋
        </h1>

        <p>
          Manage your profile,
          register courses,
          view progress,
          and submit feedback.
        </p>
      </div>

      {/* PAGE TITLE */}

      <h1 className="dashboard-title">
        Student Dashboard
      </h1>

      {/* STATISTICS */}

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <h2>📚 Registered Courses</h2>

          <h1>{myCourses.length}</h1>
        </div>

        <div className="dashboard-card">
          <h2>⭐ Feedback Submitted</h2>

          <h1>{myFeedbacks.length}</h1>
        </div>

        <div className="dashboard-card">
          <h2>🎓 Department</h2>

          <h1>
            {currentUser?.department || "N/A"}
          </h1>
        </div>

        <div className="dashboard-card">
          <h2>📅 Academic Year</h2>

          <h1>
            {currentUser?.year || "N/A"}
          </h1>
        </div>

      </div>

      <br />

      {/* QUICK INFO */}

      <div className="card">
        <h2>Student Information</h2>

        <br />

        <p>
          <strong>Name:</strong>
          {" "}
          {currentUser?.name}
        </p>

        <br />

        <p>
          <strong>Email:</strong>
          {" "}
          {currentUser?.email}
        </p>

        <br />

        <p>
          <strong>Department:</strong>
          {" "}
          {currentUser?.department}
        </p>

        <br />

        <p>
          <strong>Year:</strong>
          {" "}
          {currentUser?.year}
        </p>
      </div>

    </div>
  );
}