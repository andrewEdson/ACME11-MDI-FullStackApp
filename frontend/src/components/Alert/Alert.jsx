import React from 'react';
import './Alert.css';

const Alert = ({message, type, onClose}) => {

    return (
        <div className="alert-container">
            <div className={`alert alert-${type}`}>
                <span>{message}</span>
                <button className='alert-close' onClick={onClose}>&times;</button>
            </div>
        </div>
    );
};

export default Alert;
