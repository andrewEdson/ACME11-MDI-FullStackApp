import React, {useContext, useEffect, useState} from 'react';
import axios from 'axios';
import { UserContext } from '../Contexts/UserContext';

const Dashboard = () => {
    const { user } = useContext(UserContext); // Get the user data from the UserContext
    const [welcomeUser, setWelcomeUser] = useState(user);
    const [equipment, setEquipment] = useState([]); 
    const [filters, setFilters] = useState({ residentID: '', location: '' }); 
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
            <p>Welcome, {welcomeUser ? welcomeUser.username : "Guest"}</p>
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
        </div>
    );
};

export default Dashboard;