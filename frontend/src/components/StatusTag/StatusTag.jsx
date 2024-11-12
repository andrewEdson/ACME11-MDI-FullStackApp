import React, { useState } from 'react';
import './StatusTag.css';

const StatusTag = ({ equipmentStatus }) => {
    const [showPopover, setShowPopover] = useState(false);

    const popoverContent = {
        Available: "This equipment is ready for use.",
        "In Use": "This equipment is currently in use.",
        Maintenance: "This equipment requires maintenance.",
        Broken: "This equipment is broken and needs repair.",
        Reserved: "This equipment is reserved for a resident."
    };

    const handleMouseEnter = () => {
        setShowPopover(true);
    };

    const handleMouseLeave = () => {
        setShowPopover(false);
    };

    const statusClass = `status-tag ${equipmentStatus.toLowerCase().replace(" ", "-")}`;

    return (
        <div 
            className={statusClass}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {equipmentStatus}
            {showPopover && (
                <div className="popover-content">
                    {popoverContent[equipmentStatus]}
                </div>
            )}
        </div>
    );
};

export default StatusTag;
