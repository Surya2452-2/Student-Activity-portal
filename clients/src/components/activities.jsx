import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  CircularProgress,
  Alert,
  IconButton,
  TableContainer,
  Card,
  CardContent,
} from "@mui/material";
import { Delete } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "./Sidebar";
import { keyframes } from "@mui/system";

export default function Activities() {
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/activities")
      .then((res) => setActivities(res.data))
      .catch(() => setError("❌ Failed to fetch activities."))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this activity?"))
      return;
    try {
      await axios.delete(`http://localhost:5000/api/activities/${id}`);
      setActivities((prev) => prev.filter((a) => a._id !== id));
    } catch {
      setError("❌ Failed to delete activity.");
    }
  };

  // Animation for Card (fade-in & slide-up)
  const fadeSlideUp = keyframes`
    from {
      opacity: 0;
      transform: translateY(40px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  `;

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        width: "100vw",
        backgroundColor: "#030b2fc3", // your chosen background
        overflowX: "hidden", // Fill full background
      }}
    >
      {/* Sidebar */}
      <Box sx={{ width: "300px", flexShrink: 0 }}>
        <Sidebar />
      </Box>

      {/* Main Content */}
      <Box
        sx={{
          flexGrow: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          p: 4,
        }}
      >
        <Card
          sx={{
            width: "100%",
            maxWidth: 1000,
            bgcolor: "#0a2a43",
            color: "white",
            boxShadow: 6,
            borderRadius: 4,
            animation: `${fadeSlideUp} 0.8s ease`,
          }}
        >
          <CardContent>
            <Typography
              variant="h4"
              sx={{
                textAlign: "center",
                fontWeight: "bold",
                color: "white",
                mb: 2,
              }}
            >
              📊 Activity Management
            </Typography>

            <Box sx={{ textAlign: "center", mb: 3 }}>
              <Button
                variant="contained"
                color="primary"
                onClick={() => navigate("/deptemp/add")}
              >
                ➕ Add Activity
              </Button>
            </Box>

            <Typography
              variant="h5"
              sx={{ textAlign: "center", fontWeight: "bold", color: "white" }}
            >
              Present Activities
            </Typography>

            {/* Loading / Error / Table */}
            {loading ? (
              <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                <CircularProgress />
              </Box>
            ) : error ? (
              <Alert severity="error" sx={{ mt: 3 }}>
                {error}
              </Alert>
            ) : (
              <TableContainer
                component={Paper}
                sx={{
                  mt: 3,
                  borderRadius: 3,
                  backgroundColor: "#e3f2fd",
                  boxShadow: 4,
                  maxHeight: "60vh",
                }}
              >
                <Table stickyHeader>
                  <TableHead>
                    <TableRow sx={{ backgroundColor: "#dbeaf8" }}>
                      <TableCell sx={{ fontWeight: "bold" }}>
                        Activity Name
                      </TableCell>
                      <TableCell sx={{ fontWeight: "bold" }}>Date</TableCell>
                      <TableCell sx={{ fontWeight: "bold" }}>
                        Description
                      </TableCell>
                      <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {activities.length > 0 ? (
                      activities.map((activity) => (
                        <TableRow key={activity._id}>
                          <TableCell>{activity.name}</TableCell>
                          <TableCell>
                            {new Date(activity.date).toLocaleString()}
                          </TableCell>
                          <TableCell>{activity.description}</TableCell>
                          <TableCell>
                            <IconButton
                              aria-label="delete"
                              color="error"
                              onClick={() => handleDelete(activity._id)}
                            >
                              <Delete />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={4} align="center">
                          No activities found.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
