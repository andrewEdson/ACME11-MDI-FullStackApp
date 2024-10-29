const express = require('express');
const router = express.Router();
const Equipment = require('../models/Equipment');

// Only Maintenance Supervisors can update status
router.patch('/updateStatus', async(req, res) =>{
    try
    {
        const {equipmentId, status} = req.body;
        const supervisor = req.user;

        if (supervisor.role !== 'maintenanceSupervisor')
        {
            return res.status(403).json({ message: 'Only Maintenance Supervisors can update equipment status.'});
        }

        const equipment = await Equipment.findById(equipmentId);
        
        // handle equipment not found scenario
        if(!equipment)
        {
            return res.status(404).json({ message: 'Equipment not found.'});
        }

        // save equipment
        equipment.status = status;
        await equipment.save();

        res.status(200).json({ message: `Status updated to ${status}.` });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update status.' });
    }
});

module.exports = router;