import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import axios from "axios";
import InputField from "../InputField/InputField";
import "./EditEquipment.css";

const EditEquipment = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const equipmentData = location.state?.equipment;

    const [equipment, setEquipment] = useState({
        name: equipmentData.name,
        type: equipmentData.type,
        status: equipmentData.status,
        location: equipmentData.location,
        residentID: equipmentData.residentID,
        maintenanceDate: equipmentData.maintenanceDate || null,
        notes: equipmentData.notes || "",
    });

    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEquipment({
            ...equipment,
            [name]: value,
        });
    };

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
        
        // Adding suffix for the day (e.g., 1st, 2nd, 3rd, etc.)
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

    const handleSaveChanges = async () => {
        
        const pacificDateTime = new Date().toLocaleString("en-US", { timeZone: "America/Los_Angeles" });
        const currentPacificDateTime = new Date(pacificDateTime);

        // If status is "Maintenance", update the maintenanceDate to the current date/time
        if (equipment.status === "Maintenance") {
            equipment.maintenanceDate = formatDateTime(currentPacificDateTime);
        }

        try {
            const response = await axios.put(`http://localhost:5000/api/equipments/${equipmentData._id}`, equipment);
            if (response.status === 200 || response.status === 201) {
                setMessage(`Equipment ${equipment.name} has been saved successfully`);
                setMessageType('success');
                setTimeout(() => {
                    navigate("/dashboard");
                }, 2000);
            }
            else {
                setMessage('Failed to update equipment');
                setMessageType('error');
                setTimeout(() => {
                    navigate("/500", { state: { error: response.data.error } });
                }, 2000);
            }
        } catch (error) {
            const duplicateStatusCode = 409;
            
            if (error.status === duplicateStatusCode) {
                setMessage(error.response.data.error);
                setMessageType('error');
            }
            else{
                navigate("/500", { state: { error: error.response.data.error } });
            }
        }
    };

    const renderForm = () => (
        <div className="form-container">
            <InputField
                label="Name"
                type="text"
                name="name"
                value={equipment.name}
                onChange={handleInputChange}
            />
            <InputField
                label="Type"
                type="text"
                name="type"
                value={equipment.type}
                onChange={handleInputChange}
            />
            <InputField
                label="Status"
                type="select"
                name="status"
                value={equipment.status}
                onChange={handleInputChange}
                options={[
                    { value: 'Available', label: 'Available' },
                    { value: 'In Use', label: 'In Use' },
                    { value: 'Maintenance', label: 'Maintenance' },
                    { value: 'Broken', label: 'Broken' },
                    { value: 'Reserved', label: 'Reserved' }
                ]}
            />
            <InputField
                label="Location"
                type="text"
                name="location"
                value={equipment.location}
                onChange={handleInputChange}
            />
            <InputField
                label="Resident ID"
                type="text"
                name="residentID"
                value={equipment.residentID}
                onChange={handleInputChange}
            />
            <InputField
                label="Notes"
                type="text"
                name="notes"
                value={equipment.notes}
                onChange={handleInputChange}
                className="notes-textarea"
            />
            <div className="button-container">
                <button type="button" className="save-button" onClick={handleSaveChanges}>Save Changes</button>
                <button type="button" className="cancel-button" onClick={() => navigate(-1)}>Cancel</button>
            </div>
        </div>
    );

    return (
        <div className="edit-equipment-page">
            <div className="logo-container-register">
                <Link to="/dashboard"><img src="/assets/Milestone Decisions. Inc. mini-photo.png" alt="app-logo" /></Link>
            </div>
            <h2>Edit Equipment</h2>
            {renderForm()}
            {message &&  
                <p className={`message ${messageType}`}>
                    {message}
                </p>
            }
        </div>
    );
};

export default EditEquipment;
