const express = require('express');
const Resident = require('../models/Resident');

const router = express.Router();

// GET route to get all residents
router.get('/', async (req, res) => {
    try {
        const residents = await Resident.find();
        res.status(200).json({ 
            message: 'Resident(s) retrieved successfully', 
            data: residents
        });
    } catch (error) {
        res.status(500).json({ error: `Server Error: ${error}` });
    }
});

// POST route to add a new resident
router.post('/addResident', async (req, res) => {
    try {
        const newResident = new Resident(req.body);
        const savedResident = await newResident.save();
        res.status(200).json({
            message: `New resident ${newResident.name} has been added successfully`,
            data: savedResident
        });
    } catch (error) {
        res.status(400).json({ error: `Bad Request: ${error}` });
    }
});

module.exports = router;
