import React from 'react';
// import RegisterForm from './components/Register/RegisterForm';
import LoginForm from './components/Login/LoginForm';

function App() {
  return(
    <div className='App'>
      {/* TODO: put company text logo */}
      <header className='App-header'>
        {/* <RegisterForm/>  */}
        <LoginForm/>
      </header>
    </div>
  );
}

export default App;