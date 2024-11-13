import React, { useContext, useState } from "react";
import axios from "axios";
import InputField from "../InputField/InputField";
import SubmitButton from "../SubmitButton/SubmitButton";
import {Link, useNavigate} from "react-router-dom";
import './LoginForm.css';
import { UserContext } from "../Contexts/UserContext";

const LoginForm = () => {
    // State for storing username and password
    const [credentials, setCredentials] = useState({
        username: '',
        password: ''
    });

    // State for success/failure message
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const [failedAttempts, setFailedAttempts] = useState(0);
    const {setUser} = useContext(UserContext); // Get the setUser function from the UserContext
    const navigate = useNavigate();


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
            // Make a POST request to login API
            const response = await axios.post("http://localhost:5000/api/users/login", credentials);

            // If login id succesful, display a message and possibly redirect
            if (response.status === 200) {
                const userData = response.data.user;
                // store the user data in local storage, or context as needed.
                sessionStorage.setItem("user", JSON.stringify(userData));
                setUser(userData); // Set the user data in the context

                setMessage("Login successful!");
                setMessageType("success");

                // Redirect to dashboard after successful login
                setTimeout(() => {
                    navigate("/dashboard"); // Redirect to dashboard after 2 seconds
                }, 2000);

                setFailedAttempts(0); // Reset failed attempts
            }
            else {
                setMessage("Login failed. Please check your username and/or password.");
                setMessageType("error");
            }
        } catch (error) {
            console.error("Error logging in:", error);
            setMessageType("error");

            if (error.response.status === 400 && error.response.data.error === 'Invalid password') {
                setFailedAttempts(prev => prev + 1); // Increment failed attempts
                if (failedAttempts >= 2) { // After 3 attempts
                    setMessage("Invalid password. Please consider using the 'Forgot Password' link.");
                } else {
                    setMessage("Invalid password, try again.");
                }
            } else if (error.response.data.error) {
                setMessage(error.response.data.message);
            } else {
                navigate("/400", { state: { error: error.response.data.message } });
            }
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
                    <img src="/assets/Milestone Decisions. Inc.  extended logo.png" alt="logo" />
                </div>
            </div>

            {renderForm()}
            {message && 
                <p className={`message ${messageType}`}>
                    {message}
                </p>
                }
                
            {/* Links for Register and Forgot Password */}
            <div className="links">
                <Link to="/register">New User? Create Your Account</Link><br/>
                <Link to="/password-reset">Forgot Password? Change Password</Link>
            </div>
        </div>
    );
};

export default LoginForm;