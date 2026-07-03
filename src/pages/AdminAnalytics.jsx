export default function AdminAnalytics() {
  const students =
    JSON.parse(localStorage.getItem("users")) || [];

  const courses =
    JSON.parse(localStorage.getItem("courses")) || [];

  const registrations =
    JSON.parse(
      localStorage.getItem("registrations")
    ) || [];

  const feedbacks =
    JSON.parse(
      localStorage.getItem("feedbacks")
    ) || [];

  return (
    <div>

      <h1 className="dashboard-title">
        Analytics
      </h1>

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <h2>Students</h2>
          <h1>{students.length}</h1>
        </div>

        <div className="dashboard-card">
          <h2>Courses</h2>
          <h1>{courses.length}</h1>
        </div>

        <div className="dashboard-card">
          <h2>Registrations</h2>
          <h1>{registrations.length}</h1>
        </div>

        <div className="dashboard-card">
          <h2>Feedbacks</h2>
          <h1>{feedbacks.length}</h1>
        </div>

      </div>

    </div>
  );
}