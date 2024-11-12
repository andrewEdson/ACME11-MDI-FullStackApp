// Popover.js
import React from 'react';
import './Popover.css';

const Popover = ({ title, content, position = 'top', isVisible }) => {
    if (!isVisible) return null;

    return (
        <div className={`popover-container ${position}`}>
            <div className="popover-arrow" />
            <div className="popover-content">
                <h3>{title}</h3>
                <p>{content}</p>
            </div>
        </div>
    );
};

export default Popover;
