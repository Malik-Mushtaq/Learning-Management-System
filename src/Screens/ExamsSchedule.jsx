// ExamSchedule.jsx
import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  CircularProgress,
  Card,
  CardContent,
  Container,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import AddIcon from "@mui/icons-material/Add";
import SchoolIcon from "@mui/icons-material/School";
import Swal from "sweetalert2";
import {
  collection,
  addDoc,
  getDocs,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../Firebase/Firebase"; // adjust path

const ExamSchedule = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [examData, setExamData] = useState({
    subject: "",
    class: "",
    date: "",
    time: "",
    room: "",
  });
  const [exams, setExams] = useState([]);

  // Fetch exams
  const fetchExams = async () => {
    try {
      setLoading(true);
      const querySnapshot = await getDocs(collection(db, "exams"));
      const examList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setExams(examList);
    } catch (error) {
      Swal.fire("Error", "Failed to fetch exams. Try again later.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExams();
  }, []);

  const handleChange = (e) => {
    setExamData({ ...examData, [e.target.name]: e.target.value });
  };

  const handleAddExam = async () => {
    if (
      examData.subject &&
      examData.class &&
      examData.date &&
      examData.time &&
      examData.room
    ) {
      try {
        setSaving(true);
        await addDoc(collection(db, "exams"), {
          ...examData,
          createdAt: serverTimestamp(),
        });
        setExamData({ subject: "", class: "", date: "", time: "", room: "" });
        setOpen(false);
        fetchExams();

        Swal.fire({
          icon: "success",
          title: "Exam Added",
          text: "The exam has been scheduled successfully!",
          timer: 2000,
          showConfirmButton: false,
        });
      } catch (error) {
        Swal.fire("Error", "Failed to add exam. Please try again.", "error");
      } finally {
        setSaving(false);
      }
    } else {
      Swal.fire("Warning", "Please fill all fields before saving.", "warning");
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 2, sm: 4 } }}>
      {/* Heading Card */}
      <Card
        sx={{
          mb: 4,
          borderRadius: 3,
          background: "linear-gradient(135deg, #1565c0, #42a5f5)",
          color: "white",
          boxShadow: 6,
        }}
      >
        <CardContent
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Box display="flex" alignItems="center" gap={2}>
            <SchoolIcon sx={{ fontSize: 50 }} />
            <Box>
              <Typography variant="h4" fontWeight="bold">
                Exam Schedule
              </Typography>
              <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
                Manage upcoming exams for all classes
              </Typography>
            </Box>
          </Box>

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpen(true)}
            sx={{
              backgroundColor: "white",
              color: "#1976d2",
              fontWeight: "bold",
              borderRadius: 2,
              textTransform: "none",
              px: 3,
              py: 1.2,
              "&:hover": { backgroundColor: "#e3f2fd" },
            }}
          >
            Add Exam
          </Button>
        </CardContent>
      </Card>

      {/* Loading State */}
      {loading ? (
        <Box display="flex" justifyContent="center" py={10}>
          <CircularProgress size={50} />
        </Box>
      ) : exams.length === 0 ? (
        // Empty state
        <Paper
          sx={{ p: { xs: 4, sm: 6 }, textAlign: "center", borderRadius: 3 }}
        >
          <Typography variant="h6" color="text.secondary">
            No exams scheduled yet 📭
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={1}>
            Click <b>Add Exam</b> to create a new schedule.
          </Typography>
        </Paper>
      ) : (
        // ✅ Responsive Exam Table
        <TableContainer
          component={Paper}
          sx={{
            borderRadius: 3,
            boxShadow: 4,
            overflowX: "auto",
          }}
        >
          <Table size="small">
            <TableHead sx={{ backgroundColor: "primary.main" }}>
              <TableRow>
                {["Subject", "Class", "Date", "Time", "Room"].map((col) => (
                  <TableCell
                    key={col}
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      fontSize: { xs: "0.8rem", sm: "1rem" },
                    }}
                  >
                    {col}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {exams.map((exam, idx) => (
                <TableRow
                  key={exam.id}
                  sx={{
                    backgroundColor: idx % 2 === 0 ? "#fafafa" : "white",
                    "&:hover": { backgroundColor: "#f1f1f1" },
                    transition: "0.2s",
                  }}
                >
                  <TableCell>{exam.subject}</TableCell>
                  <TableCell>{exam.class}</TableCell>
                  <TableCell>{exam.date}</TableCell>
                  <TableCell>{exam.time}</TableCell>
                  <TableCell>{exam.room}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Add Exam Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle sx={{ fontWeight: "bold", fontSize: "1.3rem" }}>
          ➕ Add New Exam
        </DialogTitle>
        <DialogContent dividers sx={{ p: { xs: 2, sm: 3 } }}>
          <Box
            display="grid"
            gridTemplateColumns={{ xs: "1fr", sm: "1fr 1fr" }}
            gap={2}
          >
            <TextField
              name="subject"
              label="Subject"
              fullWidth
              value={examData.subject}
              onChange={handleChange}
            />
            <TextField
              name="class"
              label="Class"
              select
              fullWidth
              value={examData.class}
              onChange={handleChange}
            >
              {["9th", "10th", "11th", "12th"].map((cls) => (
                <MenuItem key={cls} value={cls}>
                  {cls}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              name="date"
              label="Date"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={examData.date}
              onChange={handleChange}
            />
            <TextField
              name="time"
              label="Time"
              type="time"
              InputLabelProps={{ shrink: true }}
              value={examData.time}
              onChange={handleChange}
            />
            <TextField
              name="room"
              label="Room"
              fullWidth
              value={examData.room}
              onChange={handleChange}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleAddExam}
            sx={{ borderRadius: 2, px: 3 }}
            disabled={saving}
          >
            {saving ? (
              <CircularProgress size={24} sx={{ color: "white" }} />
            ) : (
              "Save"
            )}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ExamSchedule;
