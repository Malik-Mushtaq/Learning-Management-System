import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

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

export default function OutlinedCard() {
  return (
    <Box sx={{ p: 3 }}>
      {/* Title */}
      <Typography 
        variant="h4" 
        sx={{ mb: 3, fontWeight: 'bold', color: 'green' }}
      >
        Fees Structure
      </Typography>

      {/* Cards container */}
      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        {fees.map((fee) => (
          <Card 
            key={fee.class} 
            variant="outlined" 
            sx={{
              minWidth: 250,
              flex: '1 1 250px',
              boxShadow: 3,
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              '&:hover': {
                transform: 'translateY(-5px)',
                boxShadow: 8
              }
            }}
          >
            <CardContent>
              <Typography variant="h6" component="div" color="secondary.main">
                Class {fee.class}
              </Typography>
              <Typography sx={{ mb: 1.5 }} color="text.secondary">
                Monthly Fees: ₹{fee.mFees}
              </Typography>
              <Typography variant="body2">
                Annual Fees: ₹{fee.aFees}
              </Typography>
            </CardContent>
            <CardActions>
              
            </CardActions>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
