import React, { useState } from 'react';
import { Box, TextField, Button, Typography, MenuItem } from '@mui/material';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '../Firebase/Firebase';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

export default function FeePaymentForm({ classNumber, monthlyFees, onClose }) {
  const [name, setName] = useState('');
  const [method, setMethod] = useState('');
  const [loading, setLoading] = useState(false);
  

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!name || !method) {
    Swal.fire({
      icon: 'warning',
      title: 'Missing Information',
      text: 'Please enter student name and payment method.',
    });
    return;
  }

  setLoading(true);
  try {
    await addDoc(collection(db, 'Payments'), {
      name,
      classNumber,
      monthlyFees,
      method,
      paid: true,
      date: new Date(),
    });

    Swal.fire({
      icon: 'success',
      title: 'Payment Successful',
      text: `Payment for ${name} has been recorded.`,
    });

    onClose();
  } catch (error) {
    console.error('Error saving payment:', error);
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'There was an error saving the payment.',
    });
  }
  setLoading(false);
};


  return (
    <Box sx={{ p: 3, border: '1px solid #ccc', borderRadius: 2, maxWidth: 400 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Fee Voucher - Class {classNumber}
      </Typography>
      <Typography sx={{ mb: 2 }}>Monthly Fee: ₹{monthlyFees}</Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          sx={{ mb: 2 }}
        />
        <TextField
          select
          fullWidth
          label="Payment Method"
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          sx={{ mb: 2 }}
        >
          <MenuItem value="Cash">Cash</MenuItem>
          <MenuItem value="Bank Transfer">Bank Transfer</MenuItem>
          <MenuItem value="Credit Card">Credit Card</MenuItem>
        </TextField>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button type="submit" variant="contained" color="primary" disabled={loading}>
            {loading ? 'Processing...' : 'Pay Now'}
          </Button>
          <Button variant="outlined" color="secondary" onClick={onClose}>
            Cancel
          </Button>
        </Box>
      </form>
    </Box>
  );
}
