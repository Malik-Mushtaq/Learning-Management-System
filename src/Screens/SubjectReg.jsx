import React, { useState, useEffect } from "react";
import { db } from "../Firebase/Firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import {
  Box,
  TextField,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Typography,
  Paper,
  MenuItem
} from "@mui/material";

export default function SubjectForm() {
  const [subjectName, setSubjectName] = useState("");
  const [className, setClassName] = useState("");
  const [group, setGroup] = useState("");
  const [classes, setClasses] = useState([]);  // State to hold classes from Firestore
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch classes from Firestore on mount
    const fetchClasses = async () => {
      try {
        const classSnap = await getDocs(collection(db, "classes"));
        const classesData = classSnap.docs.map(doc => ({
          id: doc.id,
          name: doc.data().className  // Assuming your field is 'className'
        }));
        setClasses(classesData);
      } catch (error) {
        console.error("Failed to fetch classes:", error);
        Swal.fire("Error", "Failed to fetch classes from database", "error");
      }
    };

    fetchClasses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!subjectName || !className || !group) {
      Swal.fire("Error", "Please fill all fields", "error");
      return;
    }

    try {
      await addDoc(collection(db, "Subjects"), {
        subjectName,
        className,
        group,
        createdAt: new Date(),
      });

      Swal.fire("Success", "Subject added successfully", "success");
      setSubjectName("");
      setClassName("");
      setGroup("");
      navigate("/dashboard/subject/subjlist");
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
          Add Subject
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            label="Subject Name"
            variant="outlined"
            fullWidth
            value={subjectName}
            onChange={(e) => setSubjectName(e.target.value)}
            margin="dense"
          />

          {/* Class Dropdown */}
          <TextField
            select
            label="Class"
            variant="outlined"
            fullWidth
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            margin="dense"
            required
          >
            <MenuItem value="">Select Class</MenuItem>
            {classes.map((cls) => (
              <MenuItem key={cls.id} value={cls.name}>
                {cls.name}
              </MenuItem>
            ))}
          </TextField>

          <FormControl component="fieldset" sx={{ mt: 2 }}>
            <FormLabel>Select Group</FormLabel>
            <RadioGroup
              value={group}
              onChange={(e) => setGroup(e.target.value)}
            >
              <FormControlLabel
                value="General Science"
                control={<Radio />}
                label="General Science"
              />
              <FormControlLabel
                value="Pre-Engineering"
                control={<Radio />}
                label="Pre-Engineering"
              />
            </RadioGroup>
          </FormControl>

          <Button
            variant="contained"
            color="success"
            type="submit"
            fullWidth
            sx={{ mt: 1, fontWeight: "bold", py: 1 }}
          >
            Add
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
