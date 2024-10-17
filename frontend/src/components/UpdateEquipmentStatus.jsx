import React, {useState} from "react";
import axios from 'axios';

const UpdateEquipmentStatus = () => {
    const [equipmentId, setEquipmentId] = useState('');
    const [status, setStatus] = useState('');

    const handleUpdateStatus = async () => {
        try
        {
            const response = await axios.patch('/api/maintenance/updateStatus', {
                equipmentId,
                status
            });
            alert(response.data.message);
        }
        catch (error) {
            alert('Failed to update equipment status.');
        }
    }

    return (
        <div>
            <h3>Update Equipment Status</h3>
            
            <input
            type="text"
            placeholder="Equipment ID"
            value={equipmentId}
            onChange={(e) => setEquipmentId(e.target.value)}
            />

            <input
                type="text"
                placeholder="New Status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
            />

            <button onClick={handleUpdateStatus}>Update Status</button>
        </div>
    );
};

export default UpdateEquipmentStatus;