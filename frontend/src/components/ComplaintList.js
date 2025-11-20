// src/components/ComplaintList.js

import React from 'react';
import { Typography, Grid, Card, CardContent, CardMedia, Chip } from '@mui/material';

function ComplaintList({ complaints = [] }) {

  const getPriorityChipColor = (priority) => {
    switch (priority) {
      case 'HIGH': return "error";
      case 'MEDIUM': return "warning";
      default: return "info";
    }
  };

  if (!complaints || complaints.length === 0) {
    return (
      <div>
        <Typography variant="h5" component="h2" gutterBottom>
          All Submitted Complaints
        </Typography>
        <Typography>No complaints submitted yet.</Typography>
      </div>
    );
  }

  return (
    <div>
      <Typography variant="h5" component="h2" gutterBottom sx={{ mt: 4 }}>
        All Submitted Complaints
      </Typography>
      <Grid container spacing={3}>
        {complaints.map(complaint => (
          <Grid item xs={12} sm={6} md={4} key={complaint.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              {complaint.image && (
                <CardMedia
                  component="img"
                  height="140"
                  image={`http://localhost:8000${complaint.image}`}
                  alt={complaint.title}
                />
              )}
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h6" component="div">
                  {complaint.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {complaint.description}
                </Typography>
                <Chip
                  label={`Priority: ${complaint.priority}`}
                  color={getPriorityChipColor(complaint.priority)}
                  size="small"
                  sx={{ mt: 1 }}
                />
                <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                  Reported by: {complaint.reporter} ({complaint.repeat_count} times)
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

export default ComplaintList;