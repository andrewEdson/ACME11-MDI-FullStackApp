import React, {useContext, useEffect, useState} from 'react';
import { UserContext } from '../Contexts/UserContext';

const Dashboard = () => {
    const { user } = useContext(UserContext); // Get the user data from the UserContext
    const [welcomeUser, setWelcomeUser] = useState(user);

    useEffect(() => {
        // if user is not in context, check session storage
        if (!user) {
            const storedUser = JSON.parse(sessionStorage.getItem("user"));
            setWelcomeUser(storedUser);
        }
    }, [user]);
    return (
        <div>
            <h1>Welcome, {welcomeUser ? welcomeUser.username : "Guest"}!</h1>
            <p>This is the main content area after logging in.</p>
        </div>
    );
};

export default Dashboard;