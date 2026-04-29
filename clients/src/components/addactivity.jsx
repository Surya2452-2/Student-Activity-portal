import { useState, useEffect } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  Card,
  Fade,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function AddActivity() {
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    description: "",
  });

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [fadeIn, setFadeIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setFadeIn(true);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const trimmed = {
      name: formData.name.trim(),
      date: formData.date.trim(),
      description: formData.description.trim(),
    };

    if (!trimmed.name || !trimmed.date || !trimmed.description) {
      setError("⚠️ Please fill in all fields.");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/activities", trimmed);
      setSuccess("✅ Activity added successfully!");
      setTimeout(() => navigate("/deptemp"), 1200);
    } catch (err) {
      setError(err.response?.data?.error || "❌ Failed to add activity.");
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: "#0d1b2a", // Dark background
      }}
    >
      <Sidebar />

      <Box
        sx={{
          flexGrow: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          display: "flex",
          minHeight: "100vh",
          width: "115vw",
          backgroundColor: "#0d2237c4", // your chosen background
          overflowX: "hidden",
          p: 2,
        }}
      >
        <Fade in={fadeIn} timeout={700}>
          <Card
            sx={{
              p: 4,
              borderRadius: 3,
              maxWidth: 500,
              width: "100%",
              bgcolor: "#ffffffee", // Slightly transparent white
              boxShadow: 6,
              transition: "transform 0.3s ease-in-out",
              ":hover": {
                transform: "scale(1.02)",
              },
            }}
          >
            <Typography
              variant="h4"
              fontWeight="bold"
              gutterBottom
              align="center"
              sx={{ color: "#102542" }}
            >
              ✚ Add New Activity
            </Typography>

            {success && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {success}
              </Alert>
            )}
            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <TextField
                label="Activity Name"
                name="name"
                fullWidth
                margin="normal"
                value={formData.name}
                onChange={handleChange}
                autoFocus
                required
              />
              <TextField
                label="Date"
                name="date"
                type="date"
                fullWidth
                margin="normal"
                InputLabelProps={{ shrink: true }}
                value={formData.date}
                onChange={handleChange}
                required
              />
              <TextField
                label="Description"
                name="description"
                fullWidth
                margin="normal"
                multiline
                rows={3}
                value={formData.description}
                onChange={handleChange}
                required
              />

              <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  fullWidth
                >
                  💾 Submit
                </Button>
                <Button
                  variant="outlined"
                  color="secondary"
                  fullWidth
                  onClick={() => navigate("/deptemp")}
                >
                  Cancel
                </Button>
              </Box>
            </form>
          </Card>
        </Fade>
      </Box>
    </Box>
  );
}
