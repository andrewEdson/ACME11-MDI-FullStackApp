import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginForm from './components/Login/LoginForm';
import RegisterForm from './components/Register/RegisterForm';

//# Color Pallate: https://colorhunt.co/palette/1a1a1931511e859f3df6fcdf

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <Routes>
            {/* Default route for login */}
            <Route path="/" element={<LoginForm />} />
            
            {/* Route for registration page */}
            <Route path="/register" element={<RegisterForm />} />
            
            {/* Fallback route to redirect any undefined path to login */}
            <Route path="*" element={<LoginForm />} />
          </Routes>
        </header>
      </div>
    </Router>
  );
}

export default App;