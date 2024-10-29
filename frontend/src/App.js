import React from 'react';
import UserForm from './components/UserForm';
import LoginForm from './components/LoginForm';

function App() {
  return(
    <div className='App'>
      <header className='App-header'>
        <h1>User Registration Form</h1>
        {/* <UserForm/>  */}
        <LoginForm/>
      </header>
    </div>
  );
}

export default App;