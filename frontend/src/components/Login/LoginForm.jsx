import React, { useState } from "react";
import axios from "axios";
import InputField from "../InputField/InputField";
import SubmitButton from "../SubmitButton/SubmitButton";
import './LoginForm.css';

const LoginForm = () => {
    // State for storing username and password
    const [credentials, setCredentials] = useState({
        username: '',
        password: ''
    });

    // State for success/failure message
    const [message, setMessage] = useState('');

    // Function to handle input changes
    const handleChange = (e) => {
        const {name, value} = e.target;
        setCredentials({
            ...credentials,
            [name]: value // Update the specific input field
        });
    };


    // Function to handle form submission
    const handleLogin = async (e) => {
        e.preventDefault(); // prevents page from reloading on form submit

        try
        {
            console.log("Form Data:", credentials);
            // Make a POST request to login API
            const response = await axios.post("http://localhost:5000/api/users/login", credentials);

            // If login id succesful, display a message and possibly redirect
            if (response.status === 200) {
                setMessage("Login successful!");
                console.log("User logged in:", response.data);
                // Redirect logic if needed, e.g., redirect to a dashboard
            } else {
                setMessage("Login failed. Please check your credentials.");
            }
        } catch (error) {
            console.error("Error logging in:", error);
            setMessage("An error occurred. Please try again.");
        }
    };


    const renderForm = () => (
        <form className="login-box" onSubmit={handleLogin}>
            <h3>Login</h3>

            {/* Input for Username */}
            <InputField
                label="Username"
                type="text"
                name="username"
                value = {credentials.username}
                onChange={handleChange}
            />

            {/* Input for Password */}
            <InputField
                label="Password"
                type="password"
                name="password"
                value = {credentials.password}
                onChange={handleChange}
            />

            {/* submit button */}
            <SubmitButton label="Login"/>
        </form>
    );

    return(
        <div className="login-container">
            
            {/* Space for Image */}
            <div className="logo-container">
                <div className="logo-image">
                    <img src="/assets/Milestone Decisions. Inc.  extended logo.png" alt="logo" /> {/* TODO: replace with actual logo */}
                </div>
            </div>

            {renderForm()}
            {message && <p className="message">{message}</p>}
                
            {/* Links for Register and Forgot Password */}
            <div className="links">
                <a href="/register">New User? Create Your Account</a><br/>
                <a href="/forgot-password">Forgot Password? Change Password</a>
            </div>
        </div>
    );
};

export default LoginForm;