import { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Fade,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function StudentForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    activities: "",
    rollNo: "",
  });

  const [activityOptions, setActivityOptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [fadeIn, setFadeIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setFadeIn(true);
    axios
      .get("http://localhost:5000/api/activities")
      .then((res) => {
        setActivityOptions(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch activities list.");
        setLoading(false);
      });
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const { name, email, activities, rollNo } = formData;

    if (!name || !email || !activities || !rollNo) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/enroll", formData);
      setSuccess("✅ Student added successfully!");
      setTimeout(() => navigate("/studentmongodb"), 1000);
    } catch (err) {
      const msg =
        err.response?.data?.error || "❌ Failed to add student. Try again.";
      setError(msg);
    }
  };

  const handleCancel = () => {
    navigate("/studentmongodb");
  };

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        width: "100vw",
        backgroundColor: "#0d2237c4",
        overflowX: "hidden",
      }}
    >
      <Sidebar />
      <Box
        sx={{
          flexGrow: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 4,
          ml: { sm: "325px" },
        }}
      >
        <Fade in={fadeIn} timeout={700}>
          <Paper
            elevation={6}
            sx={{
              p: 5,
              borderRadius: 4,
              width: "100%",
              maxWidth: 600,
              backgroundColor: "#ffffffee",
              backdropFilter: "blur(5px)",
              transition: "transform 0.3s ease-in-out",
              ":hover": {
                transform: "scale(1.02)",
              },
            }}
          >
            <Typography
              variant="h4"
              align="center"
              gutterBottom
              fontWeight="bold"
              sx={{ color: "#102542" }}
            >
              ✚ Add New Student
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

            {loading ? (
              <Box textAlign="center" mt={4}>
                <CircularProgress />
                <Typography variant="body2" mt={2}>
                  Loading activities...
                </Typography>
              </Box>
            ) : (
              <form onSubmit={handleSubmit}>
                <TextField
                  label="Full Name"
                  name="name"
                  fullWidth
                  margin="normal"
                  value={formData.name}
                  onChange={handleChange}
                />
                <TextField
                  label="Email"
                  name="email"
                  type="email"
                  fullWidth
                  margin="normal"
                  value={formData.email}
                  onChange={handleChange}
                />

                <FormControl fullWidth margin="normal" required>
                  <InputLabel id="activity-label">Select Activity</InputLabel>
                  <Select
                    labelId="activity-label"
                    name="activities"
                    value={formData.activities}
                    label="Select Activity"
                    onChange={handleChange}
                  >
                    {activityOptions.map((act) => (
                      <MenuItem key={act._id} value={act.name}>
                        {act.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <TextField
                  label="Roll Number"
                  name="rollNo"
                  fullWidth
                  margin="normal"
                  value={formData.rollNo}
                  onChange={handleChange}
                />

                <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    sx={{ fontWeight: "bold" }}
                  >
                    💾 Submit
                  </Button>
                  <Button
                    variant="outlined"
                    color="secondary"
                    fullWidth
                    onClick={handleCancel}
                  >
                    Cancel
                  </Button>
                </Stack>
              </form>
            )}
          </Paper>
        </Fade>
      </Box>
    </Box>
  );
}
