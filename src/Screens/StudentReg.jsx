// src/pages/StudentReg.jsx
import React, { useState, useEffect } from 'react';
import RegistrationForm from '../Components/RegForm';
import { db } from '../Firebase/Firebase';
import { collection, getDocs } from 'firebase/firestore';

export default function StudentReg() {
  const [schoolOptions, setSchoolOptions] = useState([]);

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'Schools'));
        const schools = querySnapshot.docs.map(doc => doc.data().schoolName);
        setSchoolOptions(schools);
      } catch (error) {
        console.error('Error fetching schools:', error);
      }
    };

    fetchSchools();
  }, []);

  const studentFields = [
    { name: 'firstName', label: 'First Name', type: 'text' },
    { name: 'lastName', label: 'Last Name', type: 'text' },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'className', label: 'Class', type: 'select', options: ['Class 1', 'Class 2', 'Class 3'] },
    { name: 'gender', label: 'Gender', type: 'radio', options: ['Female', 'Male'] },
    { name: 'school', label: 'School', type: 'select', options: schoolOptions }
  ];

  return (
    <RegistrationForm
      fields={studentFields}
      collectionName="Students"
      redirectPath="/dashboard"
      title="Student"
    />
  );
}
