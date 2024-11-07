import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./PasswordResetForm.css";
import InputField from "../InputField/InputField";
import SubmitButton from "../SubmitButton/SubmitButton";
// const User = require('../../User');

const PasswordResetForm = () => {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const navigate = useNavigate();

    const handleBack = () => {
        navigate(-1);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Send a POST request to the server for password reset
            const response = await axios.post("http://localhost:5000/api/users/reset-password-request", { email });

            if (response.status === 200) {
                // If successful, display success message
                setMessage("Password reset link sent to your email address.");
                setMessageType("success");

                // Optional: Redirect to the login page after a short delay
                setTimeout(() => {
                    navigate("/login");
                }, 5000);
            } else {
                // If the server responds with a non-200 status, display error message
                setMessage("Failed to send password reset link. Please try again.");
                setMessageType("error");
            }
        } catch (error) {

            const userNotFoundCode = Number(404);

            if (error.response.status === userNotFoundCode) { 
                setMessage("No user found with that email address.");
                setMessageType("error");
            }
            else {
                setMessage("An error occurred. Please try again.");
                setMessageType("error");
            }

        }
    };

    const renderForm = () => (
        <form className="password-reset-box" onSubmit={handleSubmit}>
            <h3>Reset Your Password</h3>
            <InputField
                label="Email Address"
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <div className="form-group">
                <SubmitButton label="Send Link" />
            </div>
        </form>
    );

    return (
        <div className="password-reset-page">
            <div className="logo-container-register">
                <Link to="/"><img src="/assets/Milestone Decisions. Inc. mini-photo.png" alt="app-logo" /></Link>
            </div>
            <button className="back-button" onClick={handleBack}>Back</button>

            {renderForm()}
            {message && <div className={`message ${messageType}`}>{message}</div>}
        </div>
    );
};

export default PasswordResetForm;
