import React from 'react';
import './EquipmentCard.css';
import StatusTag from '../StatusTag/StatusTag';

const EquipmentCard = ({ item, onClick }) => {

    return(
        <div className="equipment-card" onClick={onClick}>
            <h3>{item.name}</h3>
            <p><strong>Type:</strong> {item.type}</p>
            <p><strong>Status: </strong><StatusTag equipmentStatus={item.status}/></p>
            <p><strong>Resident ID:</strong> {item.residentID}</p>
            <p><strong>Location:</strong> {item.location}</p>
        </div>
    );
};

export default EquipmentCard;