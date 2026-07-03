import { useState, useEffect } from "react";

export default function CourseRegistration() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  useEffect(() => {
    const storedCourses =
      JSON.parse(localStorage.getItem("courses")) || [];

    setCourses(storedCourses);
  }, []);

  const registerCourse = (course) => {
    const registrations =
      JSON.parse(localStorage.getItem("registrations")) || [];

    const alreadyRegistered = registrations.find(
      (item) =>
        item.studentId === currentUser.id &&
        item.courseId === course.id
    );

    if (alreadyRegistered) {
      alert("You already registered this course.");
      return;
    }

    const newRegistration = {
      id: Date.now(),
      studentId: currentUser.id,
      studentName: currentUser.name,
      courseId: course.id,
      courseName: course.name,
      registrationDate:
        new Date().toLocaleDateString(),
    };

    registrations.push(newRegistration);

    localStorage.setItem(
      "registrations",
      JSON.stringify(registrations)
    );

    alert("Course Registered Successfully 🎉");
  };

  const filteredCourses = courses.filter(
    (course) =>
      course.name
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className="dashboard-title">
        📚 Course Registration
      </h1>

      <div className="card">
        <input
          type="text"
          placeholder="Search Course..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      <br />

      <div className="student-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <div
              key={course.id}
              className="student-card"
            >
              <h2>{course.name}</h2>

              <p>
                Course ID:
                {" "}
                {course.id}
              </p>

              <button
                onClick={() =>
                  registerCourse(course)
                }
              >
                Register
              </button>
            </div>
          ))
        ) : (
          <h2>No Courses Available</h2>
        )}
      </div>
    </div>
  );
}