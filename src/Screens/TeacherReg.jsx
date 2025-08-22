import React, { useState, useEffect } from 'react';
import RegistrationForm from './Teacherform';
import { db } from '../Firebase/Firebase';
import { collection, getDocs } from 'firebase/firestore';
import Swal from 'sweetalert2';

export default function TeacherReg() {
  const [schoolOptions, setSchoolOptions] = useState([]);
  const [subjectOptions, setSubjectOptions] = useState([]); // all subjects with class info
  const [classOptions, setClassOptions] = useState([]);
  const [selectedClass, setSelectedClass] = useState(''); // track selected class

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch Schools
        const schoolSnapshot = await getDocs(collection(db, 'Schools'));
        const schools = schoolSnapshot.docs.map(doc => doc.data().schoolName);
        setSchoolOptions(schools);

        // Fetch Subjects with class info
        const subjectSnapshot = await getDocs(collection(db, 'Subjects'));
        const subjects = subjectSnapshot.docs.map(doc => doc.data());
        setSubjectOptions(subjects);

        // Fetch Classes
        const classSnapshot = await getDocs(collection(db, 'classes'));
        const classes = classSnapshot.docs.map(doc => doc.data().className);
        setClassOptions(classes);
      } catch (error) {
        console.error('Error fetching data:', error);
        Swal.fire('Error', 'Failed to load schools, subjects, or classes', 'error');
      }
    };

    fetchData();
  }, []);

  // Filter subjects based on selected class
  
    const filteredSubjects = selectedClass
      ? subjectOptions
          .filter(subj => subj.className === selectedClass)
          .map(subj => subj.subjectName)
      : [];


  // Fields for RegistrationForm
  const teacherFields = [
    { name: 'firstName', label: 'First Name', type: 'text' },
    { name: 'lastName', label: 'Last Name', type: 'text' },
    { name: 'email', label: 'Email', type: 'email' },
    {
      name: 'class',
      label: 'Class',
      type: 'select',
      options: classOptions,
      onChange :(e) => setSelectedClass(e.target.value), // update selected class
    },
    { name: 'subject', label: 'Subject', type: 'select', options: filteredSubjects },
    { name: 'gender', label: 'Gender', type: 'radio', options: ['Female', 'Male'] },
    { name: 'school', label: 'School', type: 'select', options: schoolOptions }
  ];
 console.log(selectedClass)
  return (
    <RegistrationForm
      fields={teacherFields}
      collectionName="Teachers"
      redirectPath="/dashboard/teacher/teacherlist"
      title="Teacher"
    />
  );
}
