import React, { useState } from "react";
import axios from "axios"; // Import axios for making HTTP requests
import InputField from "../InputField/InputField"; // Import reusable InputField component
import SubmitButton from "../SubmitButton/SubmitButton"; // Import reusable SubmitButton component
import './AddEquipment.css'; // Import the CSS file for styling the form
import {Link, useNavigate} from "react-router-dom";

// Define the UserForm component
const AddEquipmentForm = () => { 

    const [equipment, setEquipment] = useState({
        name: '',
        type: '',
        status: 'Available', // Default value
        location: '',
    });


    // State to manage success or failure messages after form submission
    const statusOptions = ['Available', 'In Use', 'Maintenance', 'Broken', 'Reserved'];
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const navigate = useNavigate();


    // Function to handle changes in the input fields
    const handleChange = (e) => {
        const {name, value} = e.target;
        setEquipment({
            ...equipment, // Keep the existing state
            [name]: value, // Update only the field the user is interacting with
        });
    };

    const handleBack = () => {
        navigate(-1);
    };

    // Function to handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault(); // Prebent the page from reloading

        try {
            console.log("Form Data:", equipment);
            // Use axios to send a POST request to the server
            const response = await axios.post('http://localhost:5000/api/equipments/addEquipment', equipment);
            
            // Check if the request was successful (HTTP status 200)
            if (response.status === 200 || response.status === 201) {
                setMessage('Equipment added successfully');
                setMessageType('success');
                setTimeout(() => {
                    navigate("/dashboard") // Redirect to dashboard after 2 seconds
                }, 2000);
            } else {
                setMessage('Failed to add equipment');
                setMessageType('error');
            }
        } catch (error) {
            console.error("Error adding equipment:", error);
            if (error.response.status === 409) {
                navigate("/409", {state: {error: error.response.data.message}});
            } 
            else 
            {
                navigate("/400", {state: {error: error.response.data.message}});
            }
        }; 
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

            <SubmitButton label="Add Equipment" />
        </form>
    );

    // Main return statement that renders the form
    return (
        <div className="registration-page">
            <div className="logo-container-register">
                <Link to="/dashboard"><img src="/assets/Milestone Decisions. Inc. mini-photo.png" alt="app-logo" /></Link>
            </div>
            {renderForm()} {/* Call the renderForm function to display the form */}

            {/* Show success or error message if it exists */}
            {message &&  
                <p className={`message ${messageType}`}>
                    {message}
                </p>
            }
            <button className="back-button" onClick={handleBack}>Back</button>
        </div>
    );

};

export default AddEquipmentForm;