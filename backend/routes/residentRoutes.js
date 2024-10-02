const express = require('express');
const Resident = require('../models/Resident');
const bcrypt = require('bcryptjs');
const User = require('../models/User');


const router = express.Router();

// GET route to get all residents
router.get('/', async (req, res) => { //  for context the resident route is appended in server.js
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
        const {username, roomNumber} = req.body;


        // Find the user by username
        const user = await User.findOne({ username });
        if (!user || user.role !== 'resident')
        {
            return res.status(400).json({error: 'You must be a registerd user with resident role to create a resident.'});
        }

        // Calculate age based on the user's date of birth
        const calculateAge = (dateOfBirth) => {
            const today = new Date();
            const birthDate = new Date(dateOfBirth);
            let age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();

            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                age--;
            }
            return age;
        };

        // reason why I need to redefine the calcAge because the 'age' property is a virtual property
        const age = calculateAge(user.dateOfBirth);
        const name = `${user.firstName} ${user.lastName}`;

        // creating a new resident
        const newResident = new Resident({name, age, roomNumber});
        await newResident.save();


        res.status(200).json({
            message: `New resident ${newResident.name} has been added successfully and linked to ${user.username}`,
            data: newResident
        });
    } catch (error) {
        res.status(400).json({ error: `Bad Request: ${error}` });
    }
});

module.exports = router;
