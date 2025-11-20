// src/components/Register.js

import React, { useState } from 'react';
import axios from 'axios';
import { TextField, Button, Box, Typography } from '@mui/material';

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    password2: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/register/', formData);
      console.log('User registered successfully:', response.data);
      alert('Registration successful! Please log in.');
    } catch (error) {
      const errorData = error.response.data;
      let errorMessage = 'Registration failed. Please check your input.';
      if (errorData.username) {
        errorMessage = `Username error: ${errorData.username[0]}`;
      } else if (errorData.email) {
        errorMessage = `Email error: ${errorData.email[0]}`;
      } else if (errorData.password) {
        errorMessage = `Password error: ${errorData.password[0]}`;
      }
      console.error('There was an error registering!', errorData);
      alert(errorMessage);
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
    >
      <Typography variant="h5" component="h2">
        Register
      </Typography>
      <TextField
        label="Username"
        name="username"
        value={formData.username}
        onChange={handleChange}
        required
        variant="outlined"
        fullWidth
      />
      <TextField
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        required
        variant="outlined"
        fullWidth
      />
      <TextField
        label="Password"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        required
        variant="outlined"
        fullWidth
      />
      <TextField
        label="Confirm Password"
        name="password2"
        type="password"
        value={formData.password2}
        onChange={handleChange}
        required
        variant="outlined"
        fullWidth
      />
      <Button type="submit" variant="contained" color="primary">
        Register
      </Button>
    </Box>
  );
}

export default Register;