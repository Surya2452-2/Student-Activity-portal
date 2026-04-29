import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Fade,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Sidebar from "./Sidebar";
import axios from "axios";

export default function EnrolledActivities() {
  const [activitiesWithStudents, setActivitiesWithStudents] = useState([]);
  const [error, setError] = useState("");
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);

    const fetchData = async () => {
      try {
        const activityRes = await axios.get(
          "http://localhost:5000/api/activities"
        );
        const activities = activityRes.data;

        const dataWithStudents = await Promise.all(
          activities.map(async (activity) => {
            const studentRes = await axios.get(
              `http://localhost:5000/api/enroll`
            );
            const filteredStudents = studentRes.data.filter(
              (student) => student.activities === activity.name
            );
            return {
              activityName: activity.name,
              students: filteredStudents,
            };
          })
        );

        setActivitiesWithStudents(dataWithStudents);
      } catch (err) {
        setError("Failed to fetch enrolled activities.");
      }
    };

    fetchData();
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        bgcolor: "#0d1b2a",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        display: "flex",
        minHeight: "100vh",
        width: "115vw",
      }}
    >
      <Sidebar />

      <Box
        sx={{
          flexGrow: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          px: 1,
          py: 1,
          backgroundColor: "#0d2237cc",
        }}
      >
        <Fade in={fadeIn} timeout={700}>
          <Card
            sx={{
              p: 4,
              borderRadius: 3,
              width: "100%",
              maxWidth: "1000px",
              bgcolor: "#ffffffdd",
              boxShadow: 6,
              transition: "transform 0.3s ease-in-out",
              ":hover": {
                transform: "scale(1.01)",
              },
            }}
          >
            <CardContent>
              <Typography
                variant="h4"
                fontWeight="bold"
                align="center"
                color="#102542"
                gutterBottom
              >
                📋Enrolled Activities
              </Typography>

              {activitiesWithStudents.map((entry, index) => (
                <Accordion key={index} sx={{ mb: 2 }}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography fontWeight="bold">
                      {entry.activityName}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    {entry.students.length > 0 ? (
                      <Paper elevation={3} sx={{ p: 2 }}>
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell>
                                <strong>Name</strong>
                              </TableCell>
                              <TableCell>
                                <strong>Email</strong>
                              </TableCell>
                              <TableCell>
                                <strong>Roll No</strong>
                              </TableCell>
                              <TableCell>
                                <strong>Activity</strong>
                              </TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {entry.students.map((student) => (
                              <TableRow key={student._id}>
                                <TableCell>{student.name}</TableCell>
                                <TableCell>{student.email}</TableCell>
                                <TableCell>{student.rollNo}</TableCell>
                                <TableCell>{entry.activityName}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </Paper>
                    ) : (
                      <Typography>
                        No students enrolled in this activity.
                      </Typography>
                    )}
                  </AccordionDetails>
                </Accordion>
              ))}

              {activitiesWithStudents.length === 0 && (
                <Typography color="error" align="center">
                  {error || "No activities found."}
                </Typography>
              )}
            </CardContent>
          </Card>
        </Fade>
      </Box>
    </Box>
  );
}
