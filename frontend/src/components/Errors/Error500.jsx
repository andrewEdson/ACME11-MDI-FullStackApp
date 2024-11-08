import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './ErrorPage.css'; // Assuming you have a CSS file for styling

const Error500 = ({customMessage}) => {

    const navigate = useNavigate();
    const location = useLocation();
    const message = customMessage || location.state?.message || "Something went wrong on our end. Please try again or Contact support team.";
    
    return (
        <div className="error-Page">
            <div className="error-box">
                <h1>500 - Server Error</h1>
                <h2>Internal Server Error</h2>
                <p>{message}</p>
                <button onClick={() => navigate(-1)}>Go Back</button>
            </div>
        </div>
    );
};

export default Error500;