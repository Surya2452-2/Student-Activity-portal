import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(true);
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("theme") !== "light"
  );
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      setIsOpen(!mobile);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleSidebar = () => setIsOpen((prev) => !prev);
  const toggleTheme = () => setIsDark((prev) => !prev);

  const navItems = [
    { path: "/studentmongodb", label: "✍ Enroll" },
    { path: "/deptemp", label: "📝 Activities" },
    { path: "/deptempcrud", label: "✅ Enrolled Activities" },
    { path: "/logout", label: "⮜ Logout" },
  ];

  const handleNavClick = (path) => {
    navigate(path);
    if (isMobile) setIsOpen(false);
  };

  const styles = {
    Sidebar: {
      width: "250px",
      height: "100vh",
      backgroundColor: isDark ? "#1e293b" : "#f3f4f6",
      color: isDark ? "#fff" : "#111",
      position: "fixed",
      top: 0,
      left: 0,
      transform: isOpen ? "translateX(0)" : "translateX(-100%)",
      transition: "transform 0.4s ease",
      padding: "20px",
      boxShadow: isOpen ? "2px 0 8px rgba(0,0,0,0.1)" : "none",
      zIndex: 1000,
      overflow: "hidden",
    },
    hamburger: {
      position: "fixed",
      top: 15,
      left: 15,
      fontSize: "28px",
      color: isDark ? "#facc15" : "#111",
      background: "transparent",
      border: "none",
      zIndex: 1100,
      cursor: "pointer",
    },
    link: {
      display: "block",
      padding: "12px 16px",
      marginBottom: "10px",
      borderRadius: "8px",
      color: isDark ? "#f1f5f9" : "#111827",
      textDecoration: "none",
      transition: "background 0.2s ease",
    },
    activeLink: {
      backgroundColor: isDark ? "#334155" : "#d1d5db",
      color: "#facc15",
      fontWeight: "bold",
    },
    toggleButton: {
      marginTop: "auto",
      padding: "10px 16px",
      borderRadius: "6px",
      background: isDark ? "#334155" : "#e2e8f0",
      color: isDark ? "#fff" : "#111",
      border: "none",
      cursor: "pointer",
      width: "100%",
      fontWeight: 500,
      transition: "all 0.3s ease",
    },
    title: {
      backgroundColor: "#facc15",
      color: "#1e293b",
      fontWeight: "bold",
      fontSize: "18px",
      padding: "12px",
      borderRadius: "10px",
      marginBottom: "30px",
      textAlign: "center",
      boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      textDecoration: "none",
    },
  };

  return (
    <>
      {/* Global Keyframe Styles */}
      <style>
        {`
          @keyframes fadeSlideIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes fadeItem {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

      {/* ☰ Toggle Sidebar Button (Mobile Only) */}
      {isMobile && (
        <button
          aria-label="Toggle Sidebar"
          onClick={toggleSidebar}
          style={styles.hamburger}
        >
          ☰
        </button>
      )}

      <div style={styles.Sidebar}>
        {isOpen && (
          <>
            <Link
              to="/student-dashboard"
              style={{ textDecoration: "none" }}
              onClick={() => handleNavClick("/student-dashboard")}
            >
              <div style={styles.title}>🎓 Student Dashboard</div>
            </Link>

            <div style={{ animation: "fadeSlideIn 0.6s ease forwards" }}>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {navItems.map((item, index) => (
                  <li
                    key={item.path}
                    style={{
                      animation: `fadeItem 0.4s ease ${
                        0.2 + index * 0.1
                      }s forwards`,
                      opacity: 0,
                      transform: "translateY(10px)",
                    }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => handleNavClick(item.path)}
                      style={{
                        ...styles.link,
                        ...(location.pathname === item.path
                          ? styles.activeLink
                          : {}),
                      }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* 🌗 Theme Toggle */}
          </>
        )}
      </div>
    </>
  );
}
