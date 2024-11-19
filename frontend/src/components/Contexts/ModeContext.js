import React, { createContext, useState, useEffect } from 'react';

// Create a context
export const ModeContext = createContext();

// Function to get the initial mode from sessionStorage or default to 'Manager'
const getInitialMode = () => sessionStorage.getItem('mode') || 'Manager';

// Create a provider component
export const ModeProvider = ({ children }) => {
  const [mode, setMode] = useState(getInitialMode);  // Get initial mode on load

  // Save the mode to sessionStorage whenever it changes
  useEffect(() => {
    sessionStorage.setItem('mode', mode);
  }, [mode]);

  return (
    <ModeContext.Provider value={[mode, setMode]}>  {/* Use array for simplicity */}
      {children}
    </ModeContext.Provider>
  );
};