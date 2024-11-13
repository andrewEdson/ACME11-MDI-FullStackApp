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

    const handleSaveChanges = async () => {
        try {
            const response = await axios.put(`http://localhost:5000/api/equipments/${equipmentData._id}`, equipment);
            if (response.status === 200 || response.status === 201) {
                setMessage(`Equipment ${equipment.name} has been saved successfully`);
                setMessageType('success');
                setTimeout(() => {
                    navigate("/dashboard");
                }, 2000);
            } else {
                setMessage('Failed to update equipment');
                setMessageType('error');
                setTimeout(() => {
                    navigate("/500", { state: { error: response.data.error } });
                }, 2000);
            }
        } catch (error) {
            console.error("Error updating equipment:", error);
            navigate("/500", { state: { error: error.response.data.error } });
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
