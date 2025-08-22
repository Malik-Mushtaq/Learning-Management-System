// src/pages/StudentTransfer.jsx
import React, { useState, useEffect } from 'react';
import { db } from '../Firebase/Firebase';
import { collection, getDocs, doc, updateDoc } from 'firebase/firestore';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

export default function StudentTransfer() {
  const [students, setStudents] = useState([]);
  const [schools, setSchools] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedSchool, setSelectedSchool] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Students
        const studentsSnap = await getDocs(collection(db, 'Students'));
        const studentList = studentsSnap.docs.map(docSnap => ({
          id: docSnap.id,
          ...docSnap.data()
        }));
        setStudents(studentList);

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

  const handleTransfer = async () => {
    if (!selectedStudent || !selectedSchool) {
      Swal.fire('Missing Fields', 'Please select both a student and a school.', 'warning');
      return;
    }

    try {
      const studentDocRef = doc(db, 'Students', selectedStudent);
      await updateDoc(studentDocRef, { school: selectedSchool });

      Swal.fire('Success', 'Student transferred successfully!', 'success');
      setSelectedStudent('');
      setSelectedSchool('');
      navigate('/dashboard/studentlist');
    } catch (error) {
      Swal.fire('Error', 'Failed to transfer student', 'error');
      console.error(error);
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h2>Student Transfer</h2>

      <label>Student</label>
      <select
        value={selectedStudent}
        onChange={(e) => setSelectedStudent(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
      >
        <option value="">-- Select Student --</option>
        {students.map((student) => (
          <option key={student.id} value={student.id}>
            {student.firstName} {student.lastName} ({student.school || 'No School'})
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
        Transfer Student
      </button>
    </div>
  );
}
