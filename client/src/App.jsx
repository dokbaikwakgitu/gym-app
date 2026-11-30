import { Routes, Route } from 'react-router-dom';
import LoginDialog from './pages/LoginDialog.jsx';
import HomePage from './pages/HomePage.jsx';
import Classes from './pages/Classes.jsx';
import Pricing from './pages/Pricing.jsx';
import Location from './pages/Location.jsx';
import Contact from './pages/Contact.jsx';
import api from './api/axios.js';
import { useState } from 'react';
import { AuthProvider } from './context/AuthContext.jsx';

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginDialog />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/locate-us" element={<Location />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="*" element={<h1>404 — page not found</h1>} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
