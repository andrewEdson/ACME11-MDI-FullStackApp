import React from 'react';
import './Modal.css';
import StatusTag from '../StatusTag/StatusTag';
import { useNavigate } from 'react-router-dom';

const Modal = ({isOpen, onClose, equipment}) => {
    const navigate = useNavigate();
    if(!isOpen) return null;


    const handleEditClick= () => {
        navigate(`/edit-equipment/${equipment._id}`, {state: {equipment} });
    }

    return(
        <div className="modal-overlay">
            <div className="modal-content" onClick={(e) => e.stopPropagation()} >
                <button className="close-button" onClick={onClose}>X</button>
                <button className="edit-button" onClick={handleEditClick}>Edit</button>
                <h2>{equipment.name}</h2>
                <p><strong>Type:</strong> {equipment.type}</p>
                <p><strong>Status: </strong><StatusTag equipmentStatus={equipment.status}/></p>
                <p><strong>Resident ID:</strong> {equipment.residentID}</p>
                <p><strong>Location:</strong> {equipment.location}</p>
                {/* additional notes */}
            </div>
        </div>
    );
};

export default Modal;