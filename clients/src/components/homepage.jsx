import { Box, Button, Typography, Paper, Grid } from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import backgroundImg from "../assets/homepagebackground.jpg";
import { useEffect } from "react";
import { motion } from "framer-motion";

export default function HomePage() {
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("token");
    if (isLoggedIn) navigate("/dashboard");
  }, [navigate]);

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        overflowX: "hidden",
        fontFamily: "Roboto, sans-serif",
      }}
    >
      {/* Background */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.3)), url(${backgroundImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          zIndex: 0,
          filter: "brightness(1.6)",
        }}
      />

      <Box sx={{ position: "relative", zIndex: 2 }}>
        
        {/* Navbar */}
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <Box
            sx={{
              position: "fixed",
              top: 10,
              left: 10,
             maxWidth: "91vw",
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              px:3,
              py: 1.5,
              backgroundColor: "rgba(255,255,255,0.95)",
              backdropFilter: "blur(10px)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
              zIndex: 10,
            }}
          >
            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{ display: "flex", alignItems: "center", color: "#1e293b" }}
            >
              <EmojiEventsIcon sx={{ mr: 1, color: "#facc15" }} />
              Student Activity Portal
            </Typography>

            <Button
              component={RouterLink}
              to="/login"
              variant="contained"
              sx={{
                borderRadius: 2,
                px: 2.5,
                fontWeight: "bold",
                backgroundColor: "#3b82f6",
                "&:hover": { backgroundColor: "#2563eb" },
              }}
            >
              Login
            </Button>
          </Box>
        </motion.div>

        {/* Main Section */}
        <Grid
          container
          justifyContent="center"
          alignItems="center"
          sx={{
            minHeight: "100vh",
            px: { xs: 2, sm: 4, md: 6 },
            pt: { xs: 12, md: 14 },
          }}
        >
          <Grid item xs={12}>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Paper
                elevation={6}
                sx={{
                  width: "100%",
                  maxWidth: "900px", // 🔥 key for fitting all screens
                  mx: "auto",
                  p: { xs: 3, sm: 4, md: 5 },
                  borderRadius: 4,
                  backgroundColor: "rgba(255,255,255,0.92)",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.4)",
                }}
              >
                {/* Title */}
                <Box
                  sx={{
                    backgroundColor: "#fde047",
                    px: 2,
                    py: 0.6,
                    borderRadius: 1,
                    display: "inline-block",
                    mb: 2,
                  }}
                >
                  <Typography fontWeight="bold">Register</Typography>
                </Box>

                {/* Description */}
                <Typography sx={{ mb: 2, color: "#374151" }}>
                  Join the official student portal to explore academic
                  activities, events, announcements, and personalized updates
                  tailored to your journey.
                </Typography>

                {/* Features */}
                <Typography fontWeight="bold" sx={{ mb: 1 }}>
                  Why Join Us?
                </Typography>

                <ul style={{ paddingLeft: "1.2rem", margin: 0 }}>
                  <li>Stay updated with campus events</li>
                  <li>Register for activities easily</li>
                  <li>Track your achievements</li>
                </ul>

                {/* Button */}
                <Button
                  component={RouterLink}
                  to="/register"
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 3,
                    py: 1.2,
                    borderRadius: 2,
                    fontWeight: "bold",
                    background:
                      "linear-gradient(to right, #6366f1, #16181c)",
                    "&:hover": {
                      background:
                        "linear-gradient(to right, #4f46e5, #2563eb)",
                    },
                  }}
                >
                  Go to Register
                </Button>

                {/* Quote */}
                <Typography
                  variant="caption"
                  sx={{
                    display: "block",
                    mt: 3,
                    textAlign: "center",
                    color: "#6b7280",
                  }}
                >
                  "This portal made participating in events super easy!"
                </Typography>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}