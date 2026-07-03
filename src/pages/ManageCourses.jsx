import { useState, useEffect } from "react";

export default function ManageCourses() {
  const [courses, setCourses] =
    useState([]);

  const [courseName, setCourseName] =
    useState("");

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("courses")) || [];

    setCourses(data);
  }, []);

  const addCourse = () => {
    if (!courseName) return;

    const newCourse = {
      id: Date.now(),
      name: courseName,
    };

    const updated = [
      ...courses,
      newCourse,
    ];

    setCourses(updated);

    localStorage.setItem(
      "courses",
      JSON.stringify(updated)
    );

    setCourseName("");
  };

  const deleteCourse = (id) => {
    const updated =
      courses.filter((c) => c.id !== id);

    setCourses(updated);

    localStorage.setItem(
      "courses",
      JSON.stringify(updated)
    );
  };

  return (
    <div>
      <h1 className="dashboard-title">
        Manage Courses
      </h1>

      <div className="card">
        <input
          placeholder="Course Name"
          value={courseName}
          onChange={(e) =>
            setCourseName(e.target.value)
          }
        />

        <button onClick={addCourse}>
          Add Course
        </button>
      </div>

      <div className="student-grid">
        {courses.map((course) => (
          <div
            key={course.id}
            className="student-card"
          >
            <h3>{course.name}</h3>

            <button
              onClick={() =>
                deleteCourse(course.id)
              }
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}