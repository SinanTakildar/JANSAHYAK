// src/components/Layout.js

import React from 'react';
import { AppBar, Toolbar, Typography, Container, IconButton, Box } from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';

function Layout({ children, themeMode, setThemeMode }) {
  const toggleTheme = () => {
    setThemeMode(themeMode === 'light' ? 'dark' : 'light');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="static">
        <Toolbar>
          <img src="/logo.png" alt="JanSahayak Logo" style={{ height: 30, marginRight: 5 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            JanSahayak
          </Typography>
          <IconButton sx={{ ml: 1 }} onClick={toggleTheme} color="inherit">
            {themeMode === 'dark' ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        </Toolbar>
      </AppBar>
      <Container component="main" maxWidth="md" sx={{ mt: 4, mb: 4, flexGrow: 1 }}>
        {children}
      </Container>
    </Box>
  );
}

export default Layout;