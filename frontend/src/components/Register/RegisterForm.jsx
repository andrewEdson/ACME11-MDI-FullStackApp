import React, { useState } from "react";
import axios from "axios"; // Import axios for making HTTP requests
import InputField from "../InputField/InputField"; // Import reusable InputField component
import SubmitButton from "../SubmitButton/SubmitButton"; // Import reusable SubmitButton component

// Define the UserForm component
const RegisterForm = () => {
    // State to manage the form data (user information)
    const [user, setUser] = useState({
        firstName: '',
        lastName: '',
        username: '',
        role: '',
        password: '',
        dateOfBirth: '',
    });

    // State to manage success or failure messages after form submission
    const [message, setMessage] = useState('');

    // Function to handle changes in the input fields
    const handleChange = (e) => {
        const { name, value } = e.target;
        // Update the state with the new value for the specific field
        setUser({
            ...user, // Keep the existing state
            [name]: value, // Update only the field the user is interacting with
        });
    };

    // Function to handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent the page from reloading when the form is submitted

        try {
            console.log("Form Data:", user);
            // Use axios to send a POST request to the server
            const response = await axios.post('http://localhost:5000/api/users/register', user);
            
            // Check if the request was successful (HTTP status 200)
            if (response.status === 200) {
                // If successful, show a success message and log the response
                setMessage('User registered successfully!');
                console.log('User registered:', response.data);
                
                // Refresh the page after a delay of 20 seconds
                window.setTimeout(() => {
                    window.location.reload();
                }, 20000);
            } else {
                // If the server response indicates a failure, show a failure message
                console.error('Registration failed.');
                setMessage('Registration failed. Please try again.');
            }
        } catch (error) {
            // Handle any errors that occurred during the HTTP request
            console.error('Error submitting form:', error);
            setMessage('An error occurred. Please try again.');
        }
    };

    // Refactored function to render the form elements
    const renderForm = () => (
        <form onSubmit={handleSubmit}>
            {/* Input field for First Name */}
            <InputField
                label="First Name"
                type="text"
                name="firstName"
                value={user.firstName}
                onChange={handleChange}
            />

            {/* Input field for Last Name */}
            <InputField
                label="Last Name"
                type="text"
                name="lastName"
                value={user.lastName}
                onChange={handleChange}
            />

            {/* Input field for Username */}
            <InputField
                label="Username"
                type="text"
                name="username"
                value={user.username}
                onChange={handleChange}
            />

            {/* Input field for Password */}
            <InputField
                label="Password"
                type="password"
                name="password"
                value={user.password}
                onChange={handleChange}
            />

            {/* Dropdown selection for Role */}
            <div className="input-field">
                <label htmlFor="role">Role</label>
                <select
                    id="role"
                    name="role"
                    value={user.role}
                    onChange={handleChange}
                >
                    <option value="">Select Role</option>
                    <option value="manager">Manager</option>
                    <option value="maintenanceSupervisor">Maintenance Supervisor</option>
                    <option value="caregiver">Caregiver</option>
                </select>
            </div>

            {/* Input field for Date of Birth */}
            <InputField
                label="Date of Birth"
                type="date"
                name="dateOfBirth"
                value={user.dateOfBirth}
                onChange={handleChange}
            />

            {/* Submit button to submit the form */}
            <SubmitButton label="Create User" />
        </form>
    );

    // Main return statement to render the form and message
    return (
        <div>
            {renderForm()} {/* Call the renderForm function to display the form */}
            {message && <p>{message}</p>} {/* Show success or error message if it exists */}
        </div>
    );
};

// Export the UserForm component so it can be used in other parts of the application
export default RegisterForm;
