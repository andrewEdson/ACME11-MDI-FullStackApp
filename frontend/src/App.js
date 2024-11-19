import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './components/Contexts/UserContext';
import { ModeProvider } from './components/Contexts/ModeContext';

import LoginForm from './components/Login/LoginForm';
import RegisterForm from './components/Register/RegisterForm';
import Dashboard from './components/Dashboard/Dashboard';
import PasswordResetForm from './components/PasswordReset/PasswordResetForm';
import AddEquipmentForm from './components/AddEquipment/AddEquipmentForm';
import EditEquipment from './components/EditEquipment/EditEquipment';
import Error404 from './components/Errors/Error404';
import Error400 from './components/Errors/Error400';
import Error409 from './components/Errors/Error409';
import Error500 from './components/Errors/Error500';

//# Color Pallate: https://colorhunt.co/palette/1a1a1931511e859f3df6fcdf

function App() {
  return (
    <UserProvider> {/* Wrap the entire app with the UserProvider context */}
      <ModeProvider>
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

              {/*  */}
              <Route path="/edit-equipment/:id" element={<EditEquipment />} />

              {/* Route for 404 error -- not found */}
              <Route path="/404" element={<Error404 />} />

              {/* Route for 400 error -- bad request */}
              <Route path="/400" element={<Error400 />} />

              {/* Route for 409 error -- conflict*/}
              <Route path="/409" element={<Error409 />} />

              {/* Route for 500 error -- internal server error */}
              <Route path="/500" element={<Error500 />} />
              
              {/* Fallback route to redirect any undefined path to login */}
              <Route path="*" element={<Navigate to="/404" replace />} />
            </Routes>
          </header>
        </div>
      </Router>
      </ModeProvider>
    </UserProvider>
  );
}

export default App;