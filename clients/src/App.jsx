import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useState, useEffect } from "react";

// 📦 Component imports
import HomePage from "./components/homepage";
import LoginPage from "./components/login";
import RegisterPage from "./components/register";
import StudentDashboard from "./components/studentdashboard";
import Logout from "./components/logout";
import StudentEnrollment from "./components/studentenrollment";
import StudentForm from "./components/studentForm";
import Activities from "./components/activities";
import AddActivity from "./components/addactivity";
import EnrolledActivities from "./components/enrolledactivities"; // ✅ NEW: Enrolled Activities page

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("user");
    setIsAuthenticated(!!user);
  }, []);

  const handleAuthChange = (status) => {
    setIsAuthenticated(status);
  };

  return (
    <Router>
      <Routes>
        {/* 🌐 Root */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Navigate to="/studentmysql" replace />
            ) : (
              <HomePage />
            )
          }
        />

        {/* 🔐 Auth Routes */}
        <Route
          path="/login"
          element={<LoginPage setIsAuthenticated={handleAuthChange} />}
        />
        <Route
          path="/register"
          element={<RegisterPage setIsAuthenticated={handleAuthChange} />}
        />

        {/* 🎓 Dashboard */}
        <Route
          path="/studentmysql"
          element={
            isAuthenticated ? (
              <StudentDashboard />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* 📘 Student Management */}
        <Route
          path="/studentmongodb"
          element={
            isAuthenticated ? (
              <StudentEnrollment />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/studentmongodb/add"
          element={
            isAuthenticated ? <StudentForm /> : <Navigate to="/login" replace />
          }
        />
        <Route
          path="/studentmongodb/edit/:id"
          element={
            isAuthenticated ? <StudentForm /> : <Navigate to="/login" replace />
          }
        />

        {/* 🎯 Activities */}
        <Route
          path="/deptemp"
          element={
            isAuthenticated ? <Activities /> : <Navigate to="/login" replace />
          }
        />
        <Route
          path="/deptemp/add"
          element={
            isAuthenticated ? <AddActivity /> : <Navigate to="/login" replace />
          }
        />

        {/* ✅ Enrolled Activities */}
        <Route
          path="/deptempcrud"
          element={
            isAuthenticated ? (
              <EnrolledActivities />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* 👋 Logout */}
        <Route
          path="/logout"
          element={<Logout setIsAuthenticated={handleAuthChange} />}
        />

        {/* ❓ Fallback Route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
