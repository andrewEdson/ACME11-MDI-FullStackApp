import React from 'react';
import './EquipmentCard.css';
import StatusTag from '../StatusTag/StatusTag';

const EquipmentCard = ({ item, onClick }) => {

    return(
        <div className="equipment-card" onClick={() => onClick(item)}>
            <h3>{item.name}</h3>
            <p><strong>Type:</strong> {item.type}</p>
            <p><strong>Status: </strong><StatusTag equipmentStatus={item.status}/></p>
            <p><strong>Location:</strong> {item.location}</p>
            {item.residentID && <p><strong>Resident ID:</strong> {item.residentID}</p>}
        </div>
    );
};

export default EquipmentCard;