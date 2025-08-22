import React from 'react';
import RegistrationForm from '../Components/RegForm';

const admissionFields = [
  { name: 'firstName', label: 'First Name', type: 'text' },
  { name: 'lastName', label: 'Last Name', type: 'text' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Phone Number', type: 'tel' },
  { name: 'dob', label: 'Date of Birth', type: 'date'  },
  { name: 'qualification', label: 'Qualification', type: 'text' },
  { name: 'gender', label: 'Gender', type: 'radio', options: ['Female', 'Male'] },
];

export default function AdmissionReg() {
  return (
    <RegistrationForm
      fields={admissionFields}
      collectionName="Admissions"
      redirectPath="/dashboard"
      title="Admission"
    />
  );
}
