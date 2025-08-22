// ExamResults.jsx
import React, { useState } from "react";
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
  Card,
  CardContent,
  Container,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";

const ExamResults = () => {
  const [open, setOpen] = useState(false);
  const [results, setResults] = useState([
    {
      id: 1,
      studentName: "Ali Khan",
      class: "10",
      subject: "Mathematics",
      marks: 85,
      totalMarks: 100,
      grade: "A",
    },
    {
      id: 2,
      studentName: "Sara Ahmed",
      class: "9",
      subject: "Physics",
      marks: 78,
      totalMarks: 100,
      grade: "B+",
    },
  ]);

  const [formData, setFormData] = useState({
    studentName: "",
    class: "",
    subject: "",
    marks: "",
    totalMarks: "",
    grade: "",
  });

  // Handle form input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add new result
  const handleAddResult = () => {
    if (
      formData.studentName &&
      formData.class &&
      formData.subject &&
      formData.marks &&
      formData.totalMarks &&
      formData.grade
    ) {
      setResults([...results, { id: results.length + 1, ...formData }]);
      setFormData({
        studentName: "",
        class: "",
        subject: "",
        marks: "",
        totalMarks: "",
        grade: "",
      });
      setOpen(false);
    } else {
      alert("⚠️ Please fill all fields before saving.");
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Heading Card (consistent with Exam Schedule) */}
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
            <EmojiEventsIcon sx={{ fontSize: 50 }} />
            <Box>
              <Typography variant="h4" fontWeight="bold">
                Exam Results
              </Typography>
              <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
                Manage student grades and performance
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
              "&:hover": { backgroundColor: "#ede7f6" },
            }}
          >
            Add Result
          </Button>
        </CardContent>
      </Card>

      {/* Results Table */}
      {results.length === 0 ? (
        <Paper sx={{ p: 6, textAlign: "center", borderRadius: 3 }}>
          <Typography variant="h5" color="text.secondary">
            No results available 📭
          </Typography>
          <Typography variant="body1" color="text.secondary" mt={1}>
            Click <b>Add Result</b> to enter a student’s marks.
          </Typography>
        </Paper>
      ) : (
        <TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 4 }}>
          <Table>
            <TableHead sx={{ backgroundColor: "primary.main" }}>
              <TableRow>
                {["Student", "Class", "Subject", "Marks", "Total", "Grade"].map(
                  (col) => (
                    <TableCell
                      key={col}
                      sx={{ color: "white", fontWeight: "bold" }}
                    >
                      {col}
                    </TableCell>
                  )
                )}
              </TableRow>
            </TableHead>
            <TableBody>
              {results.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell>{row.studentName}</TableCell>
                  <TableCell>{row.class}</TableCell>
                  <TableCell>{row.subject}</TableCell>
                  <TableCell>{row.marks}</TableCell>
                  <TableCell>{row.totalMarks}</TableCell>
                  <TableCell>{row.grade}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* Add Result Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>Add New Result</DialogTitle>
        <DialogContent dividers>
          <TextField
            margin="dense"
            name="studentName"
            label="Student Name"
            fullWidth
            value={formData.studentName}
            onChange={handleChange}
          />
          <TextField
            margin="dense"
            name="class"
            label="Class"
            fullWidth
            select
            value={formData.class}
            onChange={handleChange}
          >
            {[8, 9, 10].map((cls) => (
              <MenuItem key={cls} value={cls}>
                {cls}
              </MenuItem>
            ))}
          </TextField>
          <TextField
            margin="dense"
            name="subject"
            label="Subject"
            fullWidth
            value={formData.subject}
            onChange={handleChange}
          />
          <Box display="flex" gap={2} mt={2}>
            <TextField
              name="marks"
              label="Marks Obtained"
              type="number"
              fullWidth
              value={formData.marks}
              onChange={handleChange}
            />
            <TextField
              name="totalMarks"
              label="Total Marks"
              type="number"
              fullWidth
              value={formData.totalMarks}
              onChange={handleChange}
            />
          </Box>
          <TextField
            margin="dense"
            name="grade"
            label="Grade"
            fullWidth
            value={formData.grade}
            onChange={handleChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleAddResult}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ExamResults;
