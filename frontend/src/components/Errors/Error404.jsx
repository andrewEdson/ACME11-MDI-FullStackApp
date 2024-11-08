import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './ErrorPage.css';

const Error404 = ({customMessage}) => {
    const navigate = useNavigate();
    const location = useLocation();

    const message = customMessage || location.state?.message || "sorry, the page you are looking for does not exist";

    return (
        <div className="error-Page">
            <div className="error-box">
                <h1>404 - Page Not Found</h1>
                <p>{message}</p>
                <button onClick={() => navigate(-1)}>Go Back</button>
            </div>
        </div>
    );
};

export default Error404;