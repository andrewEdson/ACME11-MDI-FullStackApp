import React, {useState} from "react";
import axios from 'axios';

const ChangeUserRole = () =>{
    const [username, setUsername] = useState('');
    const [newRole, setNewRole] = useState('caregiver');

    const handleRoleChange = async () => {
        try
        {
            const response = await axios.patch('/api/users/changeRole', {
                username, 
                newRole
            });
            alert(response.data.message);
        } catch (error) {
            alert('failed to change user role.')
        }
    }

    return(
        <div>
            <h3>Change User Role</h3>
            <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
    
            <select value={newRole} onChange={(e) => setNewRole(e.target.value)}>
                <option value="manager">Manager</option>
                <option value="maintenanceSupervisor">Maintenance Supervisor</option>
                <option value="caregiver">Caregiver</option>
            </select>
            <button onClick={handleRoleChange}>Change Role</button>
        </div>
    );
};

export default ChangeUserRole;

