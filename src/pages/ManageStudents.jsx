import { useEffect, useState } from "react";

export default function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("users")) || [];

    setStudents(data);
  }, []);

  const deleteStudent = (id) => {
    const confirmDelete = window.confirm(
      "Delete this student?"
    );

    if (!confirmDelete) return;

    const updatedStudents = students.filter(
      (student) => student.id !== id
    );

    setStudents(updatedStudents);

    localStorage.setItem(
      "users",
      JSON.stringify(updatedStudents)
    );
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      student.email
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className="dashboard-title">
        👨‍🎓 Manage Students
      </h1>

      <div className="card">
        <input
          type="text"
          placeholder="Search student by name or email..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
      </div>

      <div className="student-grid">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => (
            <div
              key={student.id}
              className="student-card"
            >
              <img
                src={
                  student.image ||
                  "https://via.placeholder.com/100"
                }
                alt="student"
                className="profile-img"
              />

              <h3>{student.name}</h3>

              <p>
                📧 {student.email}
              </p>

              <p>
                🎓 {student.department}
              </p>

              <p>
                📚 Year {student.year}
              </p>

              <button
                onClick={() =>
                  deleteStudent(student.id)
                }
              >
                Delete Student
              </button>
            </div>
          ))
        ) : (
          <h3>No Students Found</h3>
        )}
      </div>
    </div>
  );
}