import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginForm from './components/Login/LoginForm';
import RegisterForm from './components/Register/RegisterForm';
import Dashboard from './components/Dashboard/Dashboard';
import PasswordResetForm from './components/PasswordReset/PasswordResetForm';
import AddEquipmentForm from './components/AddEquipment/AddEquipmentForm';
import { UserProvider } from './components/Contexts/UserContext';

//# Color Pallate: https://colorhunt.co/palette/1a1a1931511e859f3df6fcdf

function App() {
  return (
    <UserProvider> {/* Wrap the entire app with the UserProvider context */}
      <Router>
      <div className="App">
        <header className="App-header">
          <Routes>
            {/* Explicit route for login */}
            <Route path="/login" element={<LoginForm />} />

            {/* Default route that redirects to login */}
            <Route path="/" element={<Navigate to="/login" replace />} />
                        
            {/* Route for dashboard */}
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Route for registration page */}
            <Route path="/register" element={<RegisterForm />} />

            {/* Route for password reset page */}
            <Route path="/password-reset" element={<PasswordResetForm />} />

            {/* Route to add equipment */}
            <Route path="/add-equipment" element={<AddEquipmentForm />} />

            {/* Route to view equipment */}
            
            {/* Fallback route to redirect any undefined path to login */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </header>
      </div>
    </Router>
    </UserProvider>
  );
}

export default App;