import React from "react";
import {useNavigate, useLocation} from "react-router-dom";
import './ErrorPage.css';

const Error400 = ({customMessage}) => {
    const navigate = useNavigate();
    const location = useLocation();

    const message = customMessage || location.state?.message || "There was a problem with the request you sent.";

    return (
        <div className="error-Page">
            <div className="error-box">
                <h1>400</h1>
                <h2>Bad Request</h2>
                <p>{message}</p>
                <button onClick={() => navigate(-1)}>Go Back</button>
            </div>
        </div>
    );
}

export default Error400;