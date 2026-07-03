import { useState, useEffect } from "react";

/* Auth Pages */
import Login from "./pages/Login";
import Signup from "./pages/Signup";

/* Student Pages */
import StudentDashboard from "./pages/StudentDashboard";
import Profile from "./pages/Profile";
import CourseRegistration from "./pages/CourseRegistration";
import MyCourses from "./pages/MyCourses";
import Feedback from "./pages/Feedback";

/* Admin Pages */
import AdminDashboard from "./pages/AdminDashboard";
import ManageStudents from "./pages/ManageStudents";
import ManageCourses from "./pages/ManageCourses";
import ManageFeedbacks from "./pages/ManageFeedbacks";

export default function App() {
  const [page, setPage] = useState("login");
  const [role, setRole] = useState("");

  // Check if user is already logged in when they open the app
  useEffect(() => {
    const savedRole = localStorage.getItem("role");
    if (savedRole === "admin") {
      setRole("admin");
      setPage("admin");
    } else if (savedRole === "student") {
      setRole("student");
      setPage("student");
    }
  }, []);

  // Wrap setPage so React explicitly knows the role changed during Login
  const handleNavigation = (newPage) => {
    setPage(newPage);
    setRole(localStorage.getItem("role") || "");
  };

  const logout = () => {
    const confirmLogout = window.confirm("Are you sure you want to logout?");
    if (!confirmLogout) return;

    localStorage.removeItem("currentUser");
    localStorage.removeItem("role");

    handleNavigation("login");
  };

  /* =========================
     LOGIN & SIGNUP PAGES
  ========================= */
  if (page === "login") return <Login setPage={handleNavigation} />;
  if (page === "signup") return <Signup setPage={handleNavigation} />;

  /* =========================
     ADMIN SECTION
  ========================= */
  if (role === "admin" || page === "admin") {
    return (
      <div className="layout">
        <div className="sidebar">
          <div className="logo">Admin Panel</div>

          <div className="menu-item" onClick={() => handleNavigation("admin-dashboard")}>
            📊 Dashboard
          </div>
          <div className="menu-item" onClick={() => handleNavigation("manage-students")}>
            👨‍🎓 Students
          </div>
          <div className="menu-item" onClick={() => handleNavigation("manage-courses")}>
            📚 Courses
          </div>
          <div className="menu-item" onClick={() => handleNavigation("manage-feedbacks")}>
            ⭐ Feedbacks
          </div>
          <div className="menu-item" onClick={logout}>
            🚪 Logout
          </div>
        </div>

        <div className="main-content">
          {(page === "admin-dashboard" || page === "admin") && <AdminDashboard />}
          {page === "manage-students" && <ManageStudents />}
          {page === "manage-courses" && <ManageCourses />}
          {page === "manage-feedbacks" && <ManageFeedbacks />}
        </div>
      </div>
    );
  }

  /* =========================
     STUDENT SECTION
  ========================= */
  if (role === "student" || page === "student") {
    return (
      <div className="layout">
        <div className="sidebar">
          <div className="logo">Student Portal</div>

          <div className="menu-item" onClick={() => handleNavigation("student-dashboard")}>
            🏠 Dashboard
          </div>
          <div className="menu-item" onClick={() => handleNavigation("profile")}>
            👤 Profile
          </div>
          <div className="menu-item" onClick={() => handleNavigation("course-registration")}>
            📚 Register Course
          </div>
          <div className="menu-item" onClick={() => handleNavigation("my-courses")}>
            🎓 My Courses
          </div>
          <div className="menu-item" onClick={() => handleNavigation("feedback")}>
            ⭐ Feedback
          </div>
          <div className="menu-item" onClick={logout}>
            🚪 Logout
          </div>
        </div>

        <div className="main-content">
          {(page === "student-dashboard" || page === "student") && <StudentDashboard />}
          {page === "profile" && <Profile />}
          {page === "course-registration" && <CourseRegistration />}
          {page === "my-courses" && <MyCourses />}
          {page === "feedback" && <Feedback />}
        </div>
      </div>
    );
  }

  return <Login setPage={handleNavigation} />;
}