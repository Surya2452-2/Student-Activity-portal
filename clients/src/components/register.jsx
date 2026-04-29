import { useNavigate, Link as RouterLink } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import {
  TextField,
  Button,
  Box,
  Typography,
  Alert,
  Link,
  Paper,
} from "@mui/material";
import registerBg from "../assets/registerpagebackground.jpg";

export default function RegisterPage({ setIsAuthenticated }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async () => {
    setError("");
    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        { name, email, password }
      );

      localStorage.setItem("user", response.data.email);
      setIsAuthenticated(true);
      navigate("/studentmysql");
    } catch (err) {
      const message =
        err.response?.data?.message || err.message || "Registration failed";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ height: "100vh", width: "100vw", position: "relative" }}>
      {/* 🔲 Background Image Layer */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: `url(${registerBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.8,
          zIndex: 0,
        }}
      />

      {/* 🔳 Foreground Content */}
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          height: "100%",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          px: 2,
        }}
      >
        <Paper
          elevation={10}
          sx={{
            width: "100%",
            maxWidth: 480,
            p: 5,
            borderRadius: 4,
            textAlign: "center",
            backgroundColor: "rgba(255, 255, 255, 0.92)",
            backdropFilter: "blur(8px)",
            boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
            animation: "fadeIn 1s ease-out",
            "@keyframes fadeIn": {
              "0%": { opacity: 0, transform: "translateY(30px)" },
              "100%": { opacity: 1, transform: "translateY(0)" },
            },
          }}
        >
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Student Registration 📝
          </Typography>

          <Typography variant="subtitle1" mb={3} color="text.secondary">
            Create your account to access the portal
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <TextField
            label="Student Name"
            variant="outlined"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
            margin="normal"
            autoFocus
            disabled={loading}
          />

          <TextField
            label="Email / Roll No"
            variant="outlined"
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            margin="normal"
            type="email"
            disabled={loading}
          />

          <TextField
            label="Password"
            variant="outlined"
            fullWidth
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            margin="normal"
            type="password"
            disabled={loading}
          />

          <Button
            variant="contained"
            color="primary"
            fullWidth
            onClick={handleRegister}
            disabled={!name || !email || !password || loading}
            sx={{
              mt: 2,
              py: 1.5,
              fontWeight: "bold",
              fontSize: "1rem",
              transition: "all 0.3s ease",
              background: "linear-gradient(to right, #3b82f6, #6366f1)",
              "&:hover": {
                background: "linear-gradient(to left, #2563eb, #4f46e5)",
              },
            }}
          >
            {loading ? "Registering..." : "Register"}
          </Button>

          <Typography variant="body2" mt={2}>
            Already have an account?{" "}
            <Link component={RouterLink} to="/login" underline="hover">
              Login here
            </Link>
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}
