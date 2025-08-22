// src/pages/TeacherTransfer.jsx
import React, { useState, useEffect } from 'react';
import { db } from '../Firebase/Firebase';
import { collection, getDocs, doc, updateDoc } from 'firebase/firestore';
import Swal from 'sweetalert2';
import { Navigate, useNavigate } from 'react-router-dom';

export default function TeacherTransfer() {
  const [teachers, setTeachers] = useState([]);
  const [schools, setSchools] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState('');
  const [selectedSchool, setSelectedSchool] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Teachers
        const teachersSnap = await getDocs(collection(db, 'Teachers'));
        const teacherList = teachersSnap.docs.map(docSnap => ({
          id: docSnap.id,
          ...docSnap.data()
        }));
        setTeachers(teacherList);

        // Fetch Schools
        const schoolsSnap = await getDocs(collection(db, 'Schools'));
        const schoolList = schoolsSnap.docs.map(docSnap => docSnap.data().schoolName);
        setSchools(schoolList);
      } catch (error) {
        Swal.fire('Error', 'Failed to fetch data from Firestore', 'error');
        console.error(error);
      }
    };

    fetchData();
  }, []);
  const navigate = useNavigate();

  const handleTransfer = async () => {
    if (!selectedTeacher || !selectedSchool) {
      Swal.fire('Missing Fields', 'Please select both a teacher and a school.', 'warning');
      return;
    }

    try {
      const teacherDocRef = doc(db, 'Teachers', selectedTeacher);
      await updateDoc(teacherDocRef, { school: selectedSchool });

      Swal.fire('Success', 'Teacher transferred successfully!', 'success');
      setSelectedTeacher('');
      setSelectedSchool('');
      navigate('/dashboard/teacher/teacherlist')
    } catch (error) {
      Swal.fire('Error', 'Failed to transfer teacher', 'error');
      console.error(error);
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h2>Teacher Transfer</h2>

      <label>Teacher</label>
      <select
        value={selectedTeacher}
        onChange={(e) => setSelectedTeacher(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
      >
        <option value="">-- Select Teacher --</option>
        {teachers.map((teacher) => (
          <option key={teacher.id} value={teacher.id}>
            {teacher.firstName} {teacher.lastName} ({teacher.school || 'No School'})
          </option>
        ))}
      </select>

      <label>New School</label>
      <select
        value={selectedSchool}
        onChange={(e) => setSelectedSchool(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '20px' }}
      >
        <option value="">-- Select New School --</option>
        {schools.map((school, index) => (
          <option key={index} value={school}>
            {school}
          </option>
        ))}
      </select>

      <button
        onClick={handleTransfer}
        style={{
          width: '100%',
          padding: '10px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        Transfer Teacher
      </button>
    </div>
  );
}
