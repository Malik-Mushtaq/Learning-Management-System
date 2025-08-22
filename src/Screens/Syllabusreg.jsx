import React, { useState } from "react";
import { db } from "../Firebase/Firebase"; // Make sure storage is exported in Firebase.js
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper
} from "@mui/material";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";

export default function SyllabusForm() {
  const [subjectName, setSubjectName] = useState("");
  const [className, setClassName] = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!subjectName || !className || !pdfFile) {
      Swal.fire("Error", "Please fill all fields and upload a PDF", "error");
      return;
    }

    try {
      // Upload PDF to Firebase Storage
      const storageRef = ref(storage, `syllabus/${pdfFile.name}`);
      await uploadBytes(storageRef, pdfFile);
      const pdfUrl = await getDownloadURL(storageRef);

      // Save data to Firestore
      await addDoc(collection(db, "Syllabus"), {
        subjectName,
        className,
        pdfUrl,
        createdAt: new Date(),
      });

      Swal.fire("Success", "Syllabus added successfully", "success");
      setSubjectName("");
      setClassName("");
      setPdfFile(null);
      navigate("/dashboard/syllabus/syllabuslist");
    } catch (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  return (
    <Box sx={{ maxWidth: 500, mx: "auto", mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography
          variant="h5"
          align="center"
          gutterBottom
          sx={{ fontWeight: "bold", textDecoration: "underline" }}
        >
          Syllabus Form
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            label="Subject Name"
            placeholder="Enter your subject name"
            variant="outlined"
            fullWidth
            value={subjectName}
            onChange={(e) => setSubjectName(e.target.value)}
            margin="dense"
          />

          <TextField
            label="Class"
            placeholder="Enter your class"
            variant="outlined"
            fullWidth
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            margin="dense"
          />

          <Button
            variant="contained"
            color="success"
            component="label"
            fullWidth
            startIcon={<PictureAsPdfIcon />}
            sx={{
              mt: 2,
              fontWeight: "bold",
              backgroundColor: "green",
              "&:hover": { backgroundColor: "darkgreen" }
            }}
          >
            Upload PDF
            <input
              type="file"
              accept="application/pdf"
              hidden
              onChange={(e) => setPdfFile(e.target.files[0])}
            />
          </Button>

          {pdfFile && (
            <Typography variant="body2" sx={{ mt: 1, color: "green" }}>
              {pdfFile.name}
            </Typography>
          )}

          <Button
            variant="contained"
            color="success"
            type="submit"
            fullWidth
            sx={{
              mt: 3,
              fontWeight: "bold",
              py: 1,
              backgroundColor: "green",
              "&:hover": { backgroundColor: "darkgreen" }
            }}
          >
            ADD
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
