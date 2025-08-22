import React from 'react';
import { Card, CardContent, CardActions, Button, Typography } from '@mui/material';

export default function FeeCardWithPayment({ classNumber, monthlyFees, annualFees, onPay }) {
  return (
    <Card sx={{ minWidth: 200, boxShadow: 3 }}>
      <CardContent>
        <Typography variant="h6">Class {classNumber}</Typography>
        <Typography color="text.secondary">Monthly: ₹{monthlyFees}</Typography>
        <Typography color="text.secondary">Annual: ₹{annualFees}</Typography>
      </CardContent>
      <CardActions>
        <Button 
          size="small" 
          variant="contained" 
          color="primary" 
          onClick={() => onPay(classNumber, monthlyFees)}
        >
          Pay Now
        </Button>
      </CardActions>
    </Card>
  );
}
