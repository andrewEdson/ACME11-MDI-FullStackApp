import React, {useContext, useEffect, useState} from 'react';
import { UserContext } from '../Contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import Alert from '../Alert/Alert';

const Dashboard = () => {
    const { user } = useContext(UserContext); // Get the user data from the UserContext
    const [welcomeUser, setWelcomeUser] = useState(user);
    const { logout } = useContext(UserContext);
    const navigate = useNavigate();
    const [showAlert, setShowAlert] = useState(false);

    const handleLogout = () => {
        logout();
        setShowAlert(true);
        
        if (showAlert) {
            const timeout = setTimeout(() => {
                setShowAlert(false);
                navigate('/login');
            }, 1750);

            return () => clearTimeout(timeout);
        }
    };

    useEffect(() => {
        // if user is not in context, check session storage
        if (!user) {
            const storedUser = JSON.parse(sessionStorage.getItem("user"));
            setWelcomeUser(storedUser);
        }
    }, [user]);

    useEffect(() => {
        if (showAlert) {
            const timeout = setTimeout(() => {
                setShowAlert(false);
                navigate('/login');
            }, 1750);

            return () => clearTimeout(timeout);
        }
    }, [showAlert, navigate]);
    
    return (
        <div>
            {
                showAlert && (
                    <Alert 
                        message= "You have been logged out." 
                        type="info" // can be 'success', 'error', 'warning', or 'info'
                        onClose={() => setShowAlert(false)} 
                    />
            )}
            <h1>Welcome, {welcomeUser ? welcomeUser.username : ""}!</h1>
            <p>This is the main content area after logging in.</p>
            <button className='logout-button' onClick={handleLogout}>Logout</button>
        </div>
    );
};

export default Dashboard;