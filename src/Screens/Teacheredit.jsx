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
import {
  doc,
  getDoc,
  updateDoc,
  serverTimestamp,
  collection,
  getDocs
} from 'firebase/firestore';
import Swal from 'sweetalert2';

export default function TeacherEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    gender: '',
    school: '',
    classes: ''
  });

  const [schools, setSchools] = useState([]);
  const [classOptions, setClassOptions] = useState([]);
  const [subjectOptions, setSubjectOptions] = useState([]); // filtered subjects
  const [allSubjects, setAllSubjects] = useState([]); // all subjects with class info
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch teacher data
        const docRef = doc(db, 'Teachers', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setFormData(prev => ({ ...prev, ...docSnap.data() }));
        } else {
          await Swal.fire('Not Found', 'Teacher record does not exist.', 'error');
          navigate('/dashboard/teacher/teacherlist');
          return;
        }

        // Fetch schools
        const schoolSnap = await getDocs(collection(db, 'Schools'));
        setSchools(schoolSnap.docs.map(doc => ({
          id: doc.id,
          name: doc.data().schoolName
        })));

        // Fetch classes
        const classSnap = await getDocs(collection(db, 'classes'));
        setClassOptions(classSnap.docs.map(doc => ({
          id: doc.id,
          name: doc.data().className
        })));

        // Fetch all subjects with their class info
        const subjectSnap = await getDocs(collection(db, 'Subjects'));
        const subjectsData = subjectSnap.docs.map(doc => ({
          id: doc.id,
          name: doc.data().subjectName,
          className: doc.data().className
        }));
        setAllSubjects(subjectsData);

      } catch (err) {
        console.error(err);
        Swal.fire('Error', 'Failed to fetch teacher details.', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, navigate]);

  // Filter subjects whenever classes change
  useEffect(() => {
    if (formData.classes) {
      setSubjectOptions(
        allSubjects.filter(s => s.className === formData.classes)
      );
    } else {
      setSubjectOptions([]);
    }
  }, [formData.classes, allSubjects]);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim()) {
      Swal.fire('Validation Error', 'Please fill in all required fields.', 'warning');
      return;
    }

    try {
      const docRef = doc(db, 'Teachers', id);
      await updateDoc(docRef, {
        ...formData,
        updatedAt: serverTimestamp()
      });

      await Swal.fire('Success', 'Teacher updated successfully!', 'success');
      navigate('/dashboard/teacher/teacherlist');
    } catch (err) {
      console.error(err);
      Swal.fire('Error', 'Failed to update teacher.', 'error');
    }
  };

  if (loading) return <Typography sx={{ p: 3 }}>Loading...</Typography>;

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', bgcolor: '#f5f5f5', minHeight: '80vh', width: '100%', p: 3 }}>
      <Paper sx={{ width: '100%', maxWidth: 600, p: 3, boxShadow: 3, borderRadius: 2 }}>
        <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
          Edit Teacher
        </Typography>

        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField label="First Name" name="firstName" value={formData.firstName} onChange={handleChange} fullWidth required />
            <TextField label="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} fullWidth required />
            <TextField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} fullWidth required />

            <TextField
              select
              label="Class"
              name="classes"
              value={formData.classes || ''}
              onChange={handleChange}
              fullWidth
            >
              <MenuItem value="">Select Class</MenuItem>
              {classOptions.map(c => (
                <MenuItem key={c.id} value={c.name}>{c.name}</MenuItem>
              ))}
            </TextField>

            <TextField
              select
              label="Subject"
              name="subject"
              value={formData.subject || ''}
              onChange={handleChange}
              fullWidth
              required
              disabled={!formData.classes} // disable until a class is selected
            >
              <MenuItem value="">Select Subject</MenuItem>
              {subjectOptions.map(s => (
                <MenuItem key={s.id} value={s.name}>{s.name}</MenuItem>
              ))}
            </TextField>

            <TextField select label="Gender" name="gender" value={formData.gender} onChange={handleChange} fullWidth required>
              <MenuItem value="Male">Male</MenuItem>
              <MenuItem value="Female">Female</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </TextField>

            

            <Stack direction="row" spacing={2} justifyContent="flex-end">
              <Button variant="outlined" onClick={() => navigate('/dashboard/teacher/teacherlist')}>Cancel</Button>
              <Button type="submit" variant="contained" color="primary">Save Changes</Button>
            </Stack>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}
