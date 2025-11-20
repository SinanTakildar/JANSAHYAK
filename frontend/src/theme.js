// src/theme.js
import { createTheme } from '@mui/material/styles';

// Light theme remains the same
export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: '"Poppins", "Helvetica", "Arial", sans-serif',
  },
});


export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#1db954', 
    },
    secondary: {
      main: '#f48fb1',
    },
    background: {
      default: '#121212', 
      paper: '#181818',   
    },
  },
  typography: {
    fontFamily: '"Poppins", "Helvetica", "Arial", sans-serif',
  },
});