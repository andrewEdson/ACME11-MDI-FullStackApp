import React, { useState } from "react";
import axios from 'axios'; // Import axios for making HTTP requests
import InputField from "./InputField"; // Import reusable InputField component
import SubmitButton from "./SubmitButton"; // Import reusable SubmitButton component

// Define the ChangeUserRole component
const ChangeUserRole = () => {
    // State to manage the username input
    const [username, setUsername] = useState('');
    
    // State to manage the selected new role
    const [newRole, setNewRole] = useState('caregiver');

    // Function to handle form submission and send data to the backend
    const handleRoleChange = async (e) => {
        e.preventDefault(); // Prevent the form from refreshing the page on submit
        try {
            // Use axios to send a PATCH request to update the user's role
            const response = await axios.patch('/api/users/changeRole', {
                username, // Send the username from the input field
                newRole   // Send the new role selected from the dropdown
            });

            // If the request is successful, show a success message
            alert(response.data.message);
        } catch (error) {
            // If there's an error, show a failure message
            alert('Failed to change user role.');
        }
    };

    // Main return statement to render the form
    return (
        <form onSubmit={handleRoleChange}>
            <h3>Change User Role</h3>
            
            {/* Input field for Username using InputField component */}
            <InputField
                label="Username"
                type="text"
                name="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)} // Update username state
            />
            
            {/* Dropdown menu to select the new role */}
            <div>
                <label>New Role</label>
                <select
                    value={newRole} // Bind the value to newRole state
                    onChange={(e) => setNewRole(e.target.value)} // Update newRole state
                >
                    <option value="manager">Manager</option>
                    <option value="maintenanceSupervisor">Maintenance Supervisor</option>
                    <option value="caregiver">Caregiver</option>
                </select>
            </div>

            {/* Submit button to trigger the form submission */}
            <SubmitButton label="Change Role" />
        </form>
    );
};

// Export the ChangeUserRole component so it can be used in other parts of the application
export default ChangeUserRole;
