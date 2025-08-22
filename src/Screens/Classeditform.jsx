import React, { useEffect, useState } from 'react';
import {
  Box,
  Paper,
  Stack,
  Typography,
  Button,
  TextField
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../Firebase/Firebase';
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import Swal from 'sweetalert2';

export default function ClassEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    className: '',
    section: ''
  });

  const [loading, setLoading] = useState(true);

  // Fetch class data by ID
  useEffect(() => {
    const fetchData = async () => {
      try {
        const docRef = doc(db, 'classes', id); // collection name = "Classes"
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setFormData(docSnap.data());
        } else {
          Swal.fire('Not Found', 'Class record does not exist.', 'error');
          navigate('/dashboard/class/classlist');
          return;
        }
      } catch (err) {
        console.error(err);
        Swal.fire('Error', 'Failed to fetch class details.', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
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
      const docRef = doc(db, 'classes', id);
      await updateDoc(docRef, {
        ...formData,
        updatedAt: serverTimestamp()
      });
      Swal.fire('Success', 'Class updated successfully!', 'success');
      navigate('/dashboard/class/classlist');
    } catch (err) {
      console.error(err);
      Swal.fire('Error', 'Failed to update class.', 'error');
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
          Edit Class
        </Typography>
        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField
              label="Class Name"
              name="className"
              value={formData.className}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              label="Section"
              name="section"
              value={formData.section}
              onChange={handleChange}
              fullWidth
            />
            <Stack direction="row" spacing={2} justifyContent="flex-end">
              <Button
                variant="outlined"
                onClick={() => navigate('/dashboard/class/classlist')}
              >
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
