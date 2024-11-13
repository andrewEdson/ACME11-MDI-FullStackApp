import React, { useState } from 'react';
import './Toast.css';

const Toast = ({ message, type = "info", onClose }) => {
    const [fadeOut, setFadeOut] = useState(false);

    const handleClose = () => {
        setFadeOut(true); // Trigger the fade-out animation
        setTimeout(() => {
            onClose(); // Actually remove the component after animation ends
        }, 300); // Duration should match the fadeOut animation time
    };

    return (
        <div className={`toast toast-${type} ${fadeOut ? 'fade-out' : ''}`}>
            <div className="toast-content">
                <p>{message}</p>
                <button onClick={handleClose} className="toast-close">×</button>
            </div>
        </div>
    );
};

export default Toast;
