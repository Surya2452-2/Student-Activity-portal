import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  CircularProgress,
  Alert,
  Snackbar,
} from "@mui/material";
import axios from "axios";
import Sidebar from "./Sidebar";
import { useNavigate } from "react-router-dom";

export default function StudentEnrollment() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    setLoading(true);
    axios
      .get("http://localhost:5000/api/enroll")
      .then((res) => {
        setStudents(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch enrolled students.");
        setLoading(false);
      });
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm(
      "Are you sure you want to delete this student?"
    );
    if (!confirm) return;

    try {
      await axios.delete(`http://localhost:5000/api/enroll/${id}`);
      setSuccessMessage("Student deleted successfully!");
      fetchStudents(); // Refresh the list
    } catch {
      setError("Failed to delete student.");
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        bgcolor: "#010621e4",
        minHeight: "100vh",
        overflow: "hidden",
      }}
    >
      <Sidebar />

      <Box
        sx={{
          flexGrow: 1,
          pl: { xs: 0, sm: "300px" },
          pr: 3,
          pt: 4,
          pb: 4,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-start",
          animation: "fadeSlideIn 1s ease-out",
          "@keyframes fadeSlideIn": {
            from: { opacity: 0, transform: "translateY(30px)" },
            to: { opacity: 1, transform: "translateY(0)" },
          },
        }}
      >
        <Paper
          elevation={6}
          sx={{
            width: "100%",
            maxWidth: 1150,
            p: 4,
            borderRadius: 4,
            minHeight: "20vh",
            width: "100vw",

            bgcolor: "#f4f4f4f3",
            color: "#0f375fff",
            backdropFilter: "blur(5px)",
            transition: "transform 0.3s ease, box-shadow 0.3s ease",
            "&:hover": {
              transform: "scale(1.01)",
              boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
            },
          }}
        >
          <Typography
            variant="h4"
            fontWeight="bold"
            align="center"
            gutterBottom
          >
            📓 Student Management
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "center", mb: 3 }}>
            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate("/studentmongodb/add")}
            >
              ➕ Add New Student
            </Button>
          </Box>

          <Typography
            variant="h5"
            align="center"
            fontWeight="bold"
            gutterBottom
          >
            Enrolled Students
          </Typography>

          {loading ? (
            <Box textAlign="center" mt={4}>
              <CircularProgress />
              <Typography mt={2}>Loading students...</Typography>
            </Box>
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <strong>Full Name</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Email</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Activity</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Roll No</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Actions</strong>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {students.length > 0 ? (
                  students.map((student) => (
                    <TableRow
                      key={student._id}
                      sx={{
                        transition: "all 0.3s ease",
                        "&:hover": {
                          backgroundColor: "#f4f4f4ff",
                        },
                      }}
                    >
                      <TableCell>{student.name}</TableCell>
                      <TableCell>{student.email}</TableCell>
                      <TableCell>{student.activities}</TableCell>
                      <TableCell>{student.rollNo}</TableCell>
                      <TableCell>
                        <Button
                          color="error"
                          onClick={() => handleDelete(student._id)}
                          sx={{ transition: "all 0.3s ease" }}
                        >
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} align="center">
                      {error || "No enrolled students found."}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </Paper>
      </Box>

      <Snackbar
        open={!!successMessage}
        autoHideDuration={3000}
        onClose={() => setSuccessMessage("")}
      >
        <Alert
          onClose={() => setSuccessMessage("")}
          severity="success"
          sx={{ width: "100%" }}
        >
          {successMessage}
        </Alert>
      </Snackbar>
    </Box>
  );
}
