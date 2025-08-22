import React, { useEffect, useState } from 'react';
import {
  Box,
  Paper,
  Stack,
  Typography,
  Button,
  TextField,
  MenuItem
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../Firebase/Firebase';
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import Swal from 'sweetalert2';

export default function StudentEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    className: '',
    gender: ''
  });

  const [loading, setLoading] = useState(true);

  // Fetch student data by ID
  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const docRef = doc(db, 'Students', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setFormData(docSnap.data());
        } else {
          Swal.fire('Not Found', 'Student record does not exist.', 'error');
          navigate('/dashboard/studentlist');
        }
      } catch (err) {
        console.error(err);
        Swal.fire('Error', 'Failed to fetch student details.', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchStudent();
  }, [id, navigate]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const docRef = doc(db, 'Students', id);
      await updateDoc(docRef, {
        ...formData,
        updatedAt: serverTimestamp()
      });
      Swal.fire('Success', 'Student updated successfully!', 'success');
      navigate('/dashboard/student/studentlist');
    } catch (err) {
      console.error(err);
      Swal.fire('Error', 'Failed to update student.', 'error');
    }
  };

  if (loading) return <Typography sx={{ p: 3 }}>Loading...</Typography>;

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        bgcolor: '#f5f5f5',
        minHeight: '80vh',
        width: '100%',
        p: 3
      }}
    >
      <Paper
        sx={{
          width: '100%',
          maxWidth: 600,
          p: 3,
          boxShadow: 3,
          borderRadius: 2
        }}
      >
        <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
          Edit Student
        </Typography>
        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              label="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              label="Class"
              name="className"
              value={formData.className}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              select
              label="Gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              fullWidth
              required
            >
              <MenuItem value="Male">Male</MenuItem>
              <MenuItem value="Female">Female</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </TextField>
            <Stack direction="row" spacing={2} justifyContent="flex-end">
              <Button variant="outlined" onClick={() => navigate('/dashboard/student/studentlist')}>
                Cancel
              </Button>
              <Button type="submit" variant="contained" color="primary">
                Save Changes
              </Button>
            </Stack>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}
