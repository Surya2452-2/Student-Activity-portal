// src/Components/LoginPage.jsx

import { useNavigate, Link as RouterLink } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import {
  TextField,
  Button,
  Box,
  Typography,
  Alert,
  Link,
  Paper,
  InputAdornment,
  IconButton,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import backgroundImg from "../assets/homepagebackground1.jpg"; // ✅ your image

export default function LoginPage({ setIsAuthenticated }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      navigate("/studentmysql");
    }
  }, [navigate]);

  const handleLogin = async () => {
    setError("");
    if (!email || !password) {
      setError("Email/RollNo and password are required");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        { email, password }
      );
      localStorage.setItem("user", response.data.email);
      setIsAuthenticated(true);
      navigate("/studentmysql");
    } catch (err) {
      const message =
        err.response?.data?.message || err.message || "Login failed";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.2)), url(${backgroundImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        px: 2,
      }}
    >
      <Paper
        elevation={10}
        sx={{
          width: "100%",
          maxWidth: 460,
          p: 5,
          borderRadius: 4,
          textAlign: "center",
          backgroundColor: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.3)",
          zIndex: 2,
          animation: "fadeIn 1s ease-out",
          "@keyframes fadeIn": {
            "0%": { opacity: 0, transform: "translateY(20px)" },
            "100%": { opacity: 1, transform: "translateY(0)" },
          },
        }}
      >
        <Typography
          variant="h4"
          fontWeight="bold"
          gutterBottom
          sx={{ color: "#1e293b" }}
        >
          Login to Portal
        </Typography>

        <Typography variant="subtitle1" mb={3} sx={{ color: "#64748b" }}>
          Enter your student email and password
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <TextField
          label="Email / Roll No"
          variant="outlined"
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          margin="normal"
          type="email"
          disabled={loading}
          sx={{ mb: 2 }}
        />

        <TextField
          label="Password"
          variant="outlined"
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type={showPassword ? "text" : "password"}
          disabled={loading}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <Button
          variant="contained"
          fullWidth
          onClick={handleLogin}
          disabled={!email || !password || loading}
          sx={{
            mt: 3,
            py: 1.4,
            fontWeight: "bold",
            fontSize: "1rem",
            borderRadius: 2,
            background: "linear-gradient(to right, #3b82f6, #6366f1)",
            color: "#fff",
            "&:hover": {
              background: "linear-gradient(to left, #2563eb, #4f46e5)",
            },
          }}
        >
          {loading ? "Logging in..." : "Login"}
        </Button>

        <Typography variant="body2" mt={3} sx={{ color: "#475569" }}>
          Don't have an account?{" "}
          <Link
            component={RouterLink}
            to="/register"
            underline="hover"
            sx={{ fontWeight: "bold", color: "#2563eb" }}
          >
            Register here
          </Link>
        </Typography>
      </Paper>
    </Box>
  );
}
