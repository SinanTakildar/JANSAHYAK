// src/context/AuthContext.js

import React, { createContext, useState, useEffect } from 'react';

// Create the context
export const AuthContext = createContext(null);

// Create a provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // This is a simple check. A real app would verify the token with the backend.
    const accessToken = localStorage.getItem('accessToken');
    if (accessToken) {
      // In a real app, you'd decode the token to get user info
      setUser({ loggedIn: true }); 
    }
  }, []);

  const login = (token) => {
    localStorage.setItem('accessToken', token);
    setUser({ loggedIn: true });
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};