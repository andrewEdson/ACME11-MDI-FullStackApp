import React from 'react';
import './Alert.css';

const Alert = ({ message, type="info", onClose }) => {
    return (
        <div className={`alert-container alert-${type}`}>
            <div className="alert-content">
                <span>{message}</span>
                <button className="alert-close" onClick={onClose}>&times;</button>
            </div>
        </div>
    );
};

export default Alert;
