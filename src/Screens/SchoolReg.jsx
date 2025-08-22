// src/pages/SchoolReg.jsx
import React from 'react';
import RegistrationForm from '../Components/RegForm';

const schoolFields = [
  { name: 'schoolName', label: 'School Name', type: 'text' },
  { name: 'principalName', label: 'Principal Name', type: 'text' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Phone Number', type: 'tel' },
  { name: 'establishedDate', label: 'Established Date', type: 'date' },
  { name: 'address', label: 'Address', type: 'text' },
  { name: 'schoolType', label: 'School Type', type: 'select', options: ['Primary', 'Secondary', 'Higher Secondary'] },
  { name: 'affiliation', label: 'Affiliation', type: 'text' },
];

export default function SchoolReg() {
  return (
    <RegistrationForm
      fields={schoolFields}
      collectionName="Schools"
      redirectPath="/dashboard"
      title="School"
    />
  );
}
