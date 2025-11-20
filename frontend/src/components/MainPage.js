// src/components/MainPage.js

import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import Register from './Register';
import Login from './Login';
import ComplaintForm from './ComplaintForm';
import ComplaintList from './ComplaintList';
import Map from './Map';
import { Button, Typography, Paper, Box, Divider } from '@mui/material';

function MainPage() {
  const { user, logout } = useContext(AuthContext);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    const fetchComplaints = async () => {
      if (user) {
        try {
          const accessToken = localStorage.getItem('accessToken');
          const response = await axios.get('/api/complaints/', {
            headers: { 'Authorization': `Bearer ${accessToken}` }
          });
          setComplaints(response.data);
        } catch (error) {
          console.error('Error fetching complaints:', error);
          if (error.response && error.response.status === 401) {
            logout();
          }
        }
      } else {
        setComplaints([]);
      }
    };
    fetchComplaints();
  }, [user, logout]);

  return (
    <Paper elevation={3} sx={{ padding: 3, marginTop: 3 }}>
      <Box sx={{ textAlign: 'center', marginBottom: 2 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          JanSahayak Project
        </Typography>
        {user ? (
          <Button variant="contained" color="secondary" onClick={logout}>
            Logout
          </Button>
        ) : (
          <Typography variant="subtitle1">
            Please log in or register to submit a complaint.
          </Typography>
        )}
      </Box>
      
      <Divider sx={{ marginY: 3 }} />

      {/* Show these components if the user IS logged in */}
      {user && (
        <>
          <Map complaints={complaints} />
          <ComplaintForm />
          <ComplaintList complaints={complaints} />
        </>
      )}

      {/* Show these components if the user is NOT logged in */}
      {!user && (
        <>
          {/* The empty ComplaintList section is now removed from here */}
          <Box sx={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
            <Box sx={{ flex: 1 }}><Register /></Box>
            <Box sx={{ flex: 1 }}><Login /></Box>
          </Box>
        </>
      )}
    </Paper>
  );
}

export default MainPage;