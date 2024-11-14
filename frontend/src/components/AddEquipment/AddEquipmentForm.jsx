import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios"; // Import axios for making HTTP requests
import InputField from "../InputField/InputField"; // Import reusable InputField component
import SubmitButton from "../SubmitButton/SubmitButton"; // Import reusable SubmitButton component
import './AddEquipment.css'; // Import the CSS file for styling the form

// Define the UserForm component
const AddEquipmentForm = () => { 

    const [equipment, setEquipment] = useState({
        name: '',
        type: '',
        status: 'Available', // Default value
        location: '',
        residentID: '',
        maintenanceDate: null, // Initialize maintenanceDate as null
        notes: '',
    });

    const statusOptions = ['Available', 'In Use', 'Maintenance', 'Broken', 'Reserved'];
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEquipment({
            ...equipment,
            [name]: value,
        });
    };

    // Function to format date as "Wednesday 13th November 2024, 19:04:24"
    const formatDateTime = (date) => {
        const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
        const months = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];

        const dayOfWeek = days[date.getDay()];
        const dayOfMonth = date.getDate();
        const month = months[date.getMonth()];
        const year = date.getFullYear();

        const suffix = (dayOfMonth) => {
            if (dayOfMonth >= 11 && dayOfMonth <= 13) return "th";
            switch (dayOfMonth % 10) {
                case 1: return "st";
                case 2: return "nd";
                case 3: return "rd";
                default: return "th";
            }
        };

        const hours = String(date.getHours()).padStart(2, "0");
        const minutes = String(date.getMinutes()).padStart(2, "0");
        const seconds = String(date.getSeconds()).padStart(2, "0");

        return `${dayOfWeek} ${dayOfMonth}${suffix(dayOfMonth)} ${month} ${year}, ${hours}:${minutes}:${seconds}`;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Get the current date and time in Pacific Time and format it
        const pacificDateTime = new Date().toLocaleString("en-US", { timeZone: "America/Los_Angeles" });
        const currentPacificDateTime = new Date(pacificDateTime);

        // If status is "Maintenance", set the maintenanceDate to the formatted current date/time
        if (equipment.status === "Maintenance") {
            equipment.maintenanceDate = formatDateTime(currentPacificDateTime);
        }

        try {
            const response = await axios.post('http://localhost:5000/api/equipments/addEquipment', equipment);
            
            if (response.status === 200 || response.status === 201) {
                setMessage('Equipment added successfully');
                setMessageType('success');
                setTimeout(() => {
                    navigate("/dashboard");
                }, 2000);
            } else {
                setMessage('Failed to add equipment');
                setMessageType('error');
            }
        } catch (error) {
            console.error("Error adding equipment:", error);
            if (error.response.status === 409) {
                navigate("/409", { state: { error: error.response.data.error } });
            } else {
                navigate("/400", { state: { error: error.response.data.message } });
            }
        }
    };

    const renderForm = () => (
        <form className="register-box" onSubmit={handleSubmit}>
            <h3>Add Equipment</h3>

            <InputField
                label="Name"
                type="text"
                name="name"
                value={equipment.name}
                onChange={handleChange}
            />

            <InputField
                label="Type"
                type="text"
                name="type"
                value={equipment.type}
                onChange={handleChange}
            />

            <div className="form-group">
                <label>Status</label>
                <select
                    name="status"
                    value={equipment.status}
                    onChange={handleChange}
                    className="status-dropdown"
                >
                    {statusOptions.map((status) => (
                        <option key={status} value={status}>
                            {status}
                        </option>
                    ))}
                </select>
            </div>

            <InputField
                label="Resident ID"
                type="text"
                name="residentID"
                value={equipment.residentID}
                onChange={handleChange}
            />

            <InputField
                label="Location"
                type="text"
                name="location"
                value={equipment.location}
                onChange={handleChange}
            />

            <InputField
                label="Notes"
                type="text"
                name="notes"
                value={equipment.notes}
                onChange={handleChange}
                className="notes-textarea"
            />

            <SubmitButton label="Add Equipment" />
        </form>
    );

    return (
        <div className="registration-page">
            <div className="logo-container-register">
                <Link to="/dashboard"><img src="/assets/Milestone Decisions. Inc. mini-photo.png" alt="app-logo" /></Link>
            </div>
            {renderForm()}

            {message &&  
                <p className={`message ${messageType}`}>
                    {message}
                </p>
            }
            <button className="back-button" onClick={() => navigate(-1)}>Back</button>
        </div>
    );
};

export default AddEquipmentForm;
