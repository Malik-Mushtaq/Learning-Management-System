import React, { useState } from 'react';
import {
  Box,
  TextField,
  Typography,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  MenuItem,
  Button,
  Paper
} from '@mui/material';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from '../Firebase/Firebase';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';

export default function RegistrationForm({
  fields,
  collectionName,
  redirectPath,
  title
}) {
  // Initialize state
  const initialFormData = fields.reduce((acc, field) => {
    acc[field.name] = '';
    return acc;
  }, {});

  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Default change handler
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    for (const field of fields) {
      if (!formData[field.name]) {
        Swal.fire({
          icon: 'error',
          title: 'Missing Information',
          text: `Please fill the ${field.label}`,
        });
        return;
      }
    }

    setLoading(true);
    try {
      await addDoc(collection(db, collectionName), {
        ...formData,
        createdAt: Timestamp.now()
      });

      Swal.fire({
        icon: 'success',
        title: 'Success!',
        text: `${title} registered successfully!`,
        confirmButtonColor: '#3085d6',
      }).then(() => {
        setFormData(initialFormData);
        navigate(redirectPath);
      });

    } catch (error) {
      console.error(`Error adding ${title}:`, error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: `Error adding ${title}. Please try again.`,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        bgcolor: '#fafafa',
        p: 2,
      }}
    >
      <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: 400 }}>
        <Typography
          variant="h5"
          component="h1"
          align="center"
          gutterBottom
          sx={{ textDecoration: 'underline', fontWeight: 'bold' }}
        >
          {title.toUpperCase()} REGISTRATION FORM
        </Typography>

        <form onSubmit={handleSubmit}>
          {fields.map((field) => {
            // Radio fields
            if (field.type === 'radio') {
              return (
                <FormControl margin="normal" key={field.name}>
                  <FormLabel sx={{ color: 'green', fontWeight: 'bold' }}>
                    {field.label}
                  </FormLabel>
                  <RadioGroup
                    name={field.name}
                    value={formData[field.name]}
                    onChange={(e) => {
                      handleChange(e);
                      if (field.onChange) field.onChange(e);
                    }}
                  >
                    {field.options.map((option) => (
                      <FormControlLabel
                        key={option}
                        value={option}
                        control={<Radio />}
                        label={option}
                      />
                    ))}
                  </RadioGroup>
                </FormControl>
              );
            }

            // Select fields
            if (field.type === 'select') {
              return (
                <TextField
                  select
                  key={field.name}
                  label={field.label}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={(e) => {
                    handleChange(e);
                    if (field.onChange) field.onChange(e); // ✅ custom handler
                  }}
                  fullWidth
                  margin="normal"
                >
                  {field.options.map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </TextField>
              );
            }

            // Default input fields
            return (
              <TextField
                key={field.name}
                label={field.label}
                name={field.name}
                type={field.type}
                value={formData[field.name]}
                onChange={(e) => {
                  handleChange(e);
                  if (field.onChange) field.onChange(e);
                }}
                fullWidth
                margin="normal"
              />
            );
          })}

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2 }}
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit"}
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
