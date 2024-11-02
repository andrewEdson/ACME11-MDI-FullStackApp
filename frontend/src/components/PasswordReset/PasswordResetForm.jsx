import React, {useState} from "react";
import { Link, useNavigate } from "react-router-dom";
import "./PasswordResetForm.css";
import InputField from "../InputField/InputField";
import SubmitButton from "../SubmitButton/SubmitButton";

const PasswordResetForm = () => {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
    const navigate = useNavigate();

    const handleBack = () => {
    
        navigate(-1); // Redirect to dashboard after 2 seconds
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        //TODO: handle logic for sending password reset request to the server
        console.log("Email:", email);
        // check if email is valid
        // if email is valid, send password reset link to email
        // if email is invalid, display error message
        // if successful, display success message
        // if failed, display error message
        // use setMessage and setMessageType functions to display messages

        // Send a POST request to the server to reset the password
        // If successful, display a success message
        // If failed, display an error message
        // Use the setMessage and setMessageType functions to display messages
        // Use the navigate function to redirect to another page

        // add logic to check if account with that email exists
        // if account exists, send password reset link to email
        // if account does not exist, display error message
        // if successful, display success message
        // if failed, display error message
        // use setMessage and setMessageType functions to display messages
        // use the navigate function to redirect to the same page

    
        setMessage(`Password reset link sent to your email address (${email}).`);
        setMessageType("success");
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
                <SubmitButton label="Login"/>
            </div>
        </form>
    );

    return (
        <div className="password-reset-page">
            <div className="logo-container-register">
                <Link to="/"><img src="/assets/Milestone Decisions. Inc. mini-photo.png" alt="app-logo" /></Link>
            </div>
            <button className="back-button" onClick={handleBack}> Back</button>

            {renderForm()}
            {message && <div className={`message ${messageType}`}>{message}</div>}
        </div>
    );
};

export default PasswordResetForm;