// src/components/ComplaintForm.js

import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { TextField, Button, Box, Typography, CircularProgress } from '@mui/material';

function LocationPicker({ onLocationSelect }) {
  const [position, setPosition] = useState(null);
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      onLocationSelect(e.latlng);
    },
  });
  return position === null ? null : <Marker position={position}></Marker>;
}

function ComplaintForm() {
  const { user } = useContext(AuthContext);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState(null);
  const [location, setLocation] = useState(null);
  const [category, setCategory] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setIsAnalyzing(true);
    setCategory('');

    const imageFormData = new FormData();
    imageFormData.append('image', file);

    try {
      const response = await axios.post('/api/analyze-image/', imageFormData);
      setCategory(response.data.category);
    } catch (error) {
      console.error('Error analyzing image:', error);
      alert('Could not analyze the image.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!location) {
      alert('Please select a location on the map.');
      return;
    }
    const accessToken = localStorage.getItem('accessToken');
    if (!accessToken) {
      alert('Authentication token not found. Please log in again.');
      return;
    }
    const mainFormData = new FormData();
    mainFormData.append('title', title);
    mainFormData.append('description', description);
    if (image) {
      mainFormData.append('image', image);
    }
    mainFormData.append('latitude', location.lat);
    mainFormData.append('longitude', location.lng);

    try {
      await axios.post('/api/complaints/', mainFormData, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      alert('Complaint submitted successfully!');
      window.location.reload();
    } catch (error) {
      console.error('Error submitting complaint:', error.response.data);
      alert('Failed to submit complaint.');
    }
  };

  if (!user) {
    return null;
  }

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" component="h2" gutterBottom>
        Submit a New Complaint
      </Typography>
      <Typography variant="body1" gutterBottom>
        Click on the map to select the complaint location.
      </Typography>

      <MapContainer center={[18.62, 73.81]} zoom={13} style={{ height: '300px', width: '100%', marginBottom: '20px', borderRadius: '4px' }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <LocationPicker onLocationSelect={setLocation} />
      </MapContainer>

      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField label="Title" value={title} onChange={(e) => setTitle(e.target.value)} required variant="outlined" fullWidth />
        <TextField label="Description" value={description} onChange={(e) => setDescription(e.target.value)} required multiline rows={4} variant="outlined" fullWidth />
        <Button variant="contained" component="label">
          Upload Image
          <input type="file" accept="image/*" onChange={handleImageChange} hidden required />
        </Button>
        {image && <Typography variant="body2">{image.name}</Typography>}

        {isAnalyzing && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <CircularProgress size={20} />
            <Typography variant="body2">Analyzing image...</Typography>
          </Box>
        )}
        {category && <Typography variant="body1"><strong>AI Detected Category:</strong> {category}</Typography>}

        <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
          Submit Complaint
        </Button>
      </Box>
    </Box>
  );
}

export default ComplaintForm;