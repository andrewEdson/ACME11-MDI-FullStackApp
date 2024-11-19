import React, { useContext } from 'react';
import './Modal.css';
import StatusTag from '../StatusTag/StatusTag';
import { useNavigate } from 'react-router-dom';
import { ModeContext } from '../Contexts/ModeContext';

const Modal = ({isOpen, onClose, equipment}) => {
    const navigate = useNavigate();
    const [mode, setMode] = useContext(ModeContext);
    if(!isOpen || !equipment) return null;


    const handleEditClick= () => {
        navigate(`/edit-equipment/${equipment._id}`, {state: {equipment} });
    }

    return(
        <div className="modal-overlay">
            <div className="modal-content" onClick={(e) => e.stopPropagation()} >
                <button className="close-button" onClick={onClose}>X</button>
                {mode === 'Manager' && (
                    <button className="edit-button" onClick={handleEditClick}>Edit</button>
                )}
                <h2>{equipment.name}</h2>
                <p><strong>Type:</strong> {equipment.type}</p>
                <p><strong>Status: </strong><StatusTag equipmentStatus={equipment.status}/></p>
                <p><strong>Resident ID:</strong> {equipment.residentID}</p>
                <p><strong>Location:</strong> {equipment.location}</p>
                
                {/* Conditionally render maintenanceDate and notes only in modal */}
                {equipment.maintenanceDate && (
                    <p><strong>Maintenance Date:</strong> {equipment.maintenanceDate}</p>
                )}
                {equipment.notes && (
                    <p><strong>Notes:</strong> <u><b>{equipment.notes}</b></u></p>
                )}
            </div>
        </div>
    );
};

export default Modal;