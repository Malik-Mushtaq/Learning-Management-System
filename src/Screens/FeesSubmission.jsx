import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import FeeCardWithPayment from '../Components/FeesCards';
import FeePaymentForm from './FeesVoucher';

const fees = [
  { class: 1, mFees: 500, aFees: 6000 },
  { class: 2, mFees: 600, aFees: 7000 },
  { class: 3, mFees: 700, aFees: 8000 },
  { class: 4, mFees: 800, aFees: 9000 },
  { class: 5, mFees: 900, aFees: 10000 },
  { class: 6, mFees: 1000, aFees: 11000 },
  { class: 7, mFees: 1100, aFees: 12000 },
  { class: 8, mFees: 1200, aFees: 13000 },
];

export default function FeeSubmission() {
  const [selectedPayment, setSelectedPayment] = useState(null);

  const handlePayment = (classNumber, monthlyFees) => {
    setSelectedPayment({ classNumber, monthlyFees });
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold', color: 'green' }}>
        Fee Submission
      </Typography>

      {/* Show fee cards */}
      {!selectedPayment && (
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          {fees.map((fee) => (
            <FeeCardWithPayment
              key={fee.class}
              classNumber={fee.class}
              monthlyFees={fee.mFees}
              annualFees={fee.aFees}
              onPay={() => handlePayment(fee.class, fee.mFees)}
            />
          ))}
        </Box>
      )}

      {/* Show payment form */}
      {selectedPayment && (
        <FeePaymentForm
          classNumber={selectedPayment.classNumber}
          monthlyFees={selectedPayment.monthlyFees}
          onClose={() => setSelectedPayment(null)}
        />
      )}
    </Box>
  );
}
