import React from 'react';
import './StatusTag.css';

const StatusTag = ({equipmentStatus}) => {
    return <span className={`status-tag ${equipmentStatus.toLowerCase().replace(' ', '-')}`}>{equipmentStatus}</span>
};

export default StatusTag;