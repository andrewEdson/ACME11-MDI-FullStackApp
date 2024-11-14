const express = require('express');
const Equipment = require('../models/Equipment');
const mongoose = require('mongoose');


const router = express.Router();

// GET route to get all equipment : for context the eqiupment route is appended in server.js
router.get('/', async (req, res) => { 
    try
    {
        const equipment = await Equipment.find();
        res.status(200).json({ 
            message: 'Equipment(s) revieved successfully', 
            data: equipment
        });
    }
    catch (error)
    {
        res.status(500).json({error: `Server Error:  ${error}`});
    }
});

// GET route to filter equipment by residentID, location, and type
router.get('/filter', async (req, res) => {
    try {
        const { residentID, location, type, status } = req.query;
        
        // Create a filter object
        const filter = {};
        //TODO: search for residentID may not work rn because it is saved as an objectID and not a string, so we need to convert it to a string
        
        if (residentID) filter.residentID = { $regex: new RegExp(residentID, 'i') }; // Case-insensitive regex for residentID
        if (location) filter.location = { $regex: new RegExp(location, 'i') }; // Case-insensitive regex for location
        if (type) filter.type = { $regex: new RegExp(type, 'i') }; // Case-insensitive regex for type
        if (status) filter.status = { $regex: new RegExp(status, 'i') }; // Case-insensitive regex for status
        
        // TODO: provide filtering by maintenance date soon.
        
        // Find equipment based on the filter
        const filteredEquipment = await Equipment.find(filter);
        
        res.status(200).json({
            message: 'Filtered equipment retrieved successfully',
            data: filteredEquipment
        });
    } catch (error) {
        res.status(500).json({ error: `Server Error: ${error.message}` });
    }
});

// POST route to add new equipment
router.post('/addEquipment', async (req, res) =>{
    try{
        const newEquipment = new Equipment(req.body);
        const doesEquipmentExist = await Equipment.findOne({name: newEquipment.name}, 
                                                           {location: newEquipment.location}, 
                                                           {status: newEquipment.status});

        const doesIDExist = await Equipment.findOne({residentID: newEquipment.residentID});
        
        if(doesEquipmentExist){
            return res.status(409).json({error: 'Equipment already exists. Please enter a new equipment.'});
        }
        if(doesIDExist){
            return res.status(409).json({error: 'Resident already has an equipment. Please enter a new resident ID.'});
        }

        await newEquipment.save();
        
        res.status(200).json({
            message: `new Equipment ${newEquipment.name} has been added successfully`,
            data: newEquipment
        });
    } catch (error){
        res.status(400).json({error: 'Bad Request'});
    }
});

// PUT route to update an existing equipment by ID
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params; // Get the ID from the URL parameter

        // Check if the provided ID is a valid MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'Invalid equipment ID format' });
        }

        // Check if the equipment with the provided ID exists in the database
        const existingEquipment = await Equipment.findById(id);
        if (!existingEquipment) {
            return res.status(404).json({ error: 'Equipment not found' });
        }

        // Optional: Check if any other equipment has the same residentID as the updated data
        if (req.body.residentID) {
            const duplicateResidentID = await Equipment.findOne({
                residentID: req.body.residentID,
                _id: { $ne: id } // Exclude the current equipment being updated
            });
            
            if (duplicateResidentID) {
                return res.status(409).json({
                    error: `Another equipment (${duplicateResidentID.name}) is already assigned to this resident ID.`
                });
            }
        }

        // Update the equipment with the new data
        const updatedEquipment = await Equipment.findByIdAndUpdate(id, req.body, { new: true });

        res.status(200).json({
            message: `Equipment ${updatedEquipment.name} has been updated successfully`,
            data: updatedEquipment,
        });
    } catch (error) {
        res.status(500).json({ error: `Server Error: ${error.message}` });
    }
});



module.exports = router;