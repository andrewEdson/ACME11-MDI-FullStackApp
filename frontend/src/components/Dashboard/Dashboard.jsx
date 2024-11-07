import React, {useContext, useEffect, useState} from 'react';
import axios from 'axios';
import { UserContext } from '../Contexts/UserContext';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import Alert from '../Alert/Alert';

const Dashboard = () => {
    const { user, logout } = useContext(UserContext); // Get the user data from the UserContext
    const [welcomeUser, setWelcomeUser] = useState(user);
    const [equipment, setEquipment] = useState([]); 
    const [filters, setFilters] = useState({ residentID: '', location: '' });
    const [showLoginAlert, setShowLoginAlert] = useState(true);
    const [showLogoutAlert, setShowLogoutAlert] = useState(false);
    const navigate = useNavigate();

// Fetch all equipment function
    const fetchAllEquipment = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/equipments');
            setEquipment(response.data.data);
            if (equipment.length !== 0)
            {
                setWelcomeUser("storedUser");
            }
        } catch (error) {
            console.error('Error fetching equipment:', error);
        }
    }; 

    // login alert trigger
    useEffect(() => {
        if (showLoginAlert)
        {
            const timeout = setTimeout(() =>{
                setShowLoginAlert(false);
            }, 3000) // hide the alert after 3 seconds

            return () => clearTimeout(timeout);
        }
    }, [showLoginAlert]);

    // logout alert trigger
    const handleLogout = () => {
        logout();
        setShowLogoutAlert(true);
        if (showLogoutAlert) {
            const timeout = setTimeout(() => {
                setShowLogoutAlert(false);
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

    // fetch filtered equipment
    const filterEquipment = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/equipments/filter', { params: filters });
            setEquipment(response.data.data);
        } catch (error) {
            console.error('Error filtering equipment:', error);
        }
    };

    // Handle input change for filters
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFilters({
            ...filters,
            [name]: value
        });
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-logo-container">
                <div className="dashboard-logo-image">
                    <img src="/assets/Milestone Decisions. Inc. mini-photo.png" alt="logo" />
                </div>
            </div>
            {
                showLogoutAlert && (
                    <Alert 
                        message= "You have been logged out." 
                        type="info" // can be 'success', 'error', 'warning', or 'info'
                        onClose={() => setShowLogoutAlert(false)} 
                    />
            )}
            
            {
                showLoginAlert && (
                    <Alert 
                        message={`Welcome, ${welcomeUser.username}!`}
                        type="success" // can be 'success', 'error', 'warning', or 'info'
                        onClose={() => setShowLoginAlert(false)} 
                    />
            )}
            
            <h1>Equipment List</h1>

            {/* Filter inputs */}
            <div className="filter-container">
                <input
                    type="text"
                    name="residentID"
                    placeholder="Resident ID"
                    value={filters.residentID}
                    onChange={handleInputChange}
                />
                <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    value={filters.location}
                    onChange={handleInputChange}
                />
                <button onClick={filterEquipment}>Filter</button>
                <button onClick={fetchAllEquipment}>Clear Filter</button>
            </div>

            {/* Equipment list */}
            <ul>
                {equipment.map((item) => (
                    <li key={item._id}>
                        <h3>{item.name}</h3>
                        <p>Type: {item.type}</p>
                        <p>Status: {item.status}</p>
                        <p>Resident ID: {item.residentID}</p>
                        <p>Location: {item.location}</p>
                    </li>
                ))}
            </ul>

          <button className='logout-button' onClick={handleLogout}>Logout</button>
      </div>
  
  );
    
};

export default Dashboard;