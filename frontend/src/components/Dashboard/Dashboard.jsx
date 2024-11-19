import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { UserContext } from '../Contexts/UserContext';
import { ModeContext } from '../Contexts/ModeContext';

import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import Alert from '../Alert/Alert';
import EquipmentCard from '../EquipmentCard/EquipmentCard';
import Modal from '../Modal/Modal';


const Dashboard = () => {
    const { user, logout } = useContext(UserContext);
    const [mode, setMode] = useContext(ModeContext);
    const [welcomeUser, setWelcomeUser] = useState(user);
    const [equipment, setEquipment] = useState([]);
    const [filters, setFilters] = useState({ residentID: '', location: '', type: '', status: '' });
    const [showLoginAlert, setShowLoginAlert] = useState(true);
    const [showLogoutAlert, setShowLogoutAlert] = useState(false);
    const [selectedEquipment, setSelectedEquipment] = useState(null);
    const navigate = useNavigate();

    

    // Fetch all equipment function
    const fetchAllEquipment = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/equipments');
            setEquipment(response.data.data);

        } catch (error) {
            console.error('Error fetching equipment:', error);
        }
    };

    // Login alert trigger
    useEffect(() => {
        if (showLoginAlert) {
            const timeout = setTimeout(() => {
                setShowLoginAlert(false);
            }, 3000); // Hide the alert after 3 seconds

            return () => clearTimeout(timeout);
        }
    }, [showLoginAlert]);

    // Logout function and trigger logout alert
    const handleLogout = () => {
        logout();
        setShowLogoutAlert(true);
    };

    const handleCardClick = (item) => {
        setSelectedEquipment(item); // set selected equipment and open modal
    }

    // Redirect to login after showing logout alert
    useEffect(() => {
        if (showLogoutAlert) {
            const timeout = setTimeout(() => {
                setShowLogoutAlert(false);
                navigate('/login');
            }, 1750); // Redirect after alert displays for 1.75 seconds

            return () => clearTimeout(timeout);
        }
    }, [showLogoutAlert, navigate]);

    // Check session storage for user on component mount
    useEffect(() => {
        fetchAllEquipment();
        if (!user) {
            const storedUser = JSON.parse(sessionStorage.getItem("user"));
            setWelcomeUser(storedUser);
        }
    }, [user]);

    // Fetch filtered equipment
    const getAllEquipment = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/equipments/', { params: filters });
            setEquipment(response.data.data);
        } catch (error) {
            console.error('Error getting all equipments. ', error);
        }
    };

    // Fetch filtered equipment
    const filterEquipment = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/equipments/filter', { params: filters });
            setEquipment(response.data.data);
        } catch (error) {
            console.error('Error filtering equipment:', error);
            navigate('/500', { state: { message: 'Error filtering equipment' } });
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

    // Navigate to Add Equipment page
    const goToAddEquipment = () => {
        navigate('/add-equipment');
    };

    const handleModeChange = (event) => {
        setMode(event.target.value);
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-logo-container">
                <div className="dashboard-logo-image">
                    <img src="/assets/Milestone Decisions. Inc. mini-photo.png" alt="logo" />
                </div>
            </div>
            {showLogoutAlert && (
                <Alert
                    message="You have been logged out."
                    type="info"
                    onClose={() => setShowLogoutAlert(false)}
                />
            )}
            {showLoginAlert && (
                <Alert
                    message={`Welcome, ${welcomeUser?.username || 'Guest'}!`}
                    type="success"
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
                    name="type"
                    placeholder="Type"
                    value={filters.type}
                    onChange={handleInputChange}
                />
                {/* Dropdown for Status */}
                <select
                    name="status"
                    value={filters.status}
                    onChange={handleInputChange}
                >
                    <option value="">Status</option>
                    <option value="Available">Available</option>
                    <option value="In Use">In Use</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Broken">Broken</option>
                    <option value="Reserved">Reserved</option>
                </select>
                <input
                    type="text"
                    name="location"
                    placeholder="Location"
                    value={filters.location}
                    onChange={handleInputChange}
                />
                <button onClick={getAllEquipment}>Get All Equipments</button>
                <button onClick={filterEquipment}>Filter</button>
                <button onClick={fetchAllEquipment}>Clear Filter</button>
                {mode === 'Manager' && (
                    <button className='add-equipment' onClick={goToAddEquipment}>Add Equipment</button>
                )}
            </div>

            {/* Equipment grid */}
            <div className="equipment-grid">
                {equipment.map((item) => (
                    <EquipmentCard key={item._id} item={item} onClick={() => handleCardClick(item)} />
                ))}
            </div>
            <label htmlFor="mode-select">Select Mode:</label>
            <select id="mode-select" value={mode} onChange={handleModeChange}>
                <option value="Manager">Manager</option>
                <option value="User">User</option>
            </select>
            <button className='logout-button' onClick={handleLogout}>Logout</button>

            {/* Render modal if equipment is selected */}
            <Modal
                isOpen={!!selectedEquipment}
                onClose={()=> setSelectedEquipment(null)}
                equipment={selectedEquipment}
            />
        </div>
    );
};

export default Dashboard;
