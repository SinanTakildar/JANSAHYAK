// src/App.js

import React, { useState } from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from './theme';
import Layout from './components/Layout';
// Remove the old CSS import, as MUI will handle styling
// import './App.css'; 

// We will create a new component for the main page content
import MainPage from './components/MainPage';

function App() {
  const [themeMode, setThemeMode] = useState('light');
  const theme = themeMode === 'light' ? lightTheme : darkTheme;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Layout themeMode={themeMode} setThemeMode={setThemeMode}>
        <MainPage />
      </Layout>
    </ThemeProvider>
  );
}

export default App;