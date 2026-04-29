import { useNavigate } from "react-router-dom";
import { Box, Typography, Paper } from "@mui/material";
import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import backgroundImage from "../assets/studentdashboardbackground1.jpg"; // make sure this path is correct
import dashboardImage from "../assets/dashboard.png";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  useEffect(() => {
    const userEmail = localStorage.getItem("user");
    if (userEmail) {
      setEmail(userEmail);
    } else {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background image with opacity */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 2, // adjust opacity
          zIndex: 0,
        }}
      />

      {/* Fixed Sidebar */}
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "100vh",
          width: 250,
          zIndex: 1000,
          bgcolor: "#1f2937",
        }}
      >
        <Sidebar />
      </Box>

      {/* Main content */}
      <Box
        sx={{
          flexGrow: 1,
          ml: { xs: 0, sm: "200px" },
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          px: 22,
          py: 5,
          position: "relative",
          zIndex: 1,
        }}
      >
        <Paper
          elevation={10}
          sx={{
            p: { xs: 3, sm: 25 },
            borderRadius: 5,
            width: "100%",
            maxWidth: 600,
            maxHeight: 120,
            backgroundColor: "rgba(0, 0, 0, 0.3)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
            textAlign: "center",
            transition: "transform 0.3s ease, opacity 1s ease",
            opacity: 0,
            transform: "translateY(20px)",
            animation: "fadeInUp 1s forwards",
            display: "flex", // ✅ Added
            flexDirection: "column", // ✅ Added
            justifyContent: "center", // ✅ Added
            alignItems: "center", // ✅ Added
            "@keyframes fadeInUp": {
              from: { opacity: 0, transform: "translateY(20px)" },
              to: { opacity: 1, transform: "translateY(0)" },
            },
            "&:hover": {
              transform: "scale(1.005)",
            },
          }}
        >
          <Typography
            variant="h4"
            gutterBottom
            fontWeight="bold"
            sx={{ color: "#d6dbe3ff" }}
          >
            🎓 Welcome
          </Typography>

          {/* ✅ Image at the top of the card */}
          <Box
            component="img"
            src={dashboardImage}
            alt="Dashboard Visual"
            sx={{
              width: "100%",
              maxHeight: 200,
              objectFit: "contain",
              mb: 0.5,
              borderRadius: 3,
              transition: "transform 0.4s ease",
              "&:hover": {
                transform: "scale(1.03)",
              },
            }}
          />

          <Typography variant="body1" sx={{ color: "#eceff4ff" }}>
            Use the left Sidebar to navigate your dashboard and access features
            like activities, results, and more.
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}
