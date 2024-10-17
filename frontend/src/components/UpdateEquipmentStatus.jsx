import React, { useState } from "react";
import axios from 'axios'; // Import axios for making HTTP requests
import InputField from "./InputField"; // Import reusable InputField component
import SubmitButton from "./SubmitButton"; // Import reusable SubmitButton component

// Define the UpdateEquipmentStatus component
const UpdateEquipmentStatus = () => {
    // State to manage the equipment ID input
    const [equipmentId, setEquipmentId] = useState('');
    
    // State to manage the new status input
    const [status, setStatus] = useState('');

    // Function to handle form submission and send data to the backend
    const handleUpdateStatus = async (e) => {
        e.preventDefault(); // Prevent the form from refreshing the page on submit
        try {
            // Use axios to send a PATCH request to update the equipment status
            const response = await axios.patch('/api/maintenance/updateStatus', {
                equipmentId, // Send the equipment ID from the input field
                status       // Send the new status from the input field
            });

            // If the request is successful, show a success message
            alert(response.data.message);
        } catch (error) {
            // If there's an error, show a failure message
            alert('Failed to update equipment status.');
        }
    };

    // Main return statement to render the form
    return (
        <form onSubmit={handleUpdateStatus}>
            <h3>Update Equipment Status</h3>
            
            {/* Input field for Equipment ID using InputField component */}
            <InputField
                label="Equipment ID"
                type="text"
                name="equipmentId"
                value={equipmentId}
                onChange={(e) => setEquipmentId(e.target.value)} // Update equipmentId state
            />

            {/* Input field for New Status using InputField component */}
            <InputField
                label="New Status"
                type="text"
                name="status"
                value={status}
                onChange={(e) => setStatus(e.target.value)} // Update status state
            />

            {/* Submit button to trigger the form submission */}
            <SubmitButton label="Update Status" />
        </form>
    );
};

// Export the UpdateEquipmentStatus component so it can be used in other parts of the application
export default UpdateEquipmentStatus;
