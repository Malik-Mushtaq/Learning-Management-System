import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function FormPropsTextFields({ Tag, value, onChange }) {
  return (
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '100%' } }} // Wider for responsiveness
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          id={`outlined-${Tag}`}
          label={Tag}
          value={value}         // ✅ Controlled input
          onChange={onChange}   // ✅ State updates
          fullWidth             // ✅ Responsive width
          required
        />
      </div>
    </Box>
  );
}
