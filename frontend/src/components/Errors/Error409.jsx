import React from "react";
import './ErrorPage.css';
import {useNavigate, useLocation} from "react-router-dom";

const Error409 = ({customMessage}) => {
    const navigate = useNavigate();
    const location = useLocation();

    const message = customMessage || location.state?.message || "Your request could not be completed due to a conflict or duplicate with the current state.";
    return (
        <div className="e-409 error-Page">
            <div className="error-box">
                <h1>409</h1>
                <h2>Conflict or Duplicate</h2>
                <p>{message}</p>
                <button onClick={() => navigate(-1)}>Go Back</button>
            </div>
        </div>
    );
};

export default Error409;