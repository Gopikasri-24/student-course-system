export default function MyCourses() {

  const user = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const registrations =
    JSON.parse(localStorage.getItem("registrations")) || [];

  const myCourses = registrations.filter(
    (r) => r.studentId === user.id
  );

  return (
    <div>

      <h1 className="dashboard-title">
        My Courses
      </h1>

      <div className="student-grid">

        {myCourses.map((course) => (
          <div
            key={course.id}
            className="student-card"
          >
            <h3>{course.courseName}</h3>

            <p>
              Registered On:
              {" "}
              {course.date}
            </p>
          </div>
        ))}

      </div>
    </div>
  );
}