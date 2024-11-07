const express = require('express');
const Eqiupment = require('../models/Equipment');

const router = express.Router();

// GET route to get all equipment : for context the eqiupment route is appended in server.js
router.get('/', async (req, res) => { 
    try
    {
        const equipment = await Eqiupment.find();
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


// POST route to add new equipment
router.post('/addEquipment', async (req, res) =>{
    try{
        const newEquipment = new Eqiupment(req.body);
        const doesEquipmentExist = await Eqiupment.findOne({name: newEquipment.name}, 
                                                           {location: newEquipment.location}, 
                                                           {status: newEquipment.status});
        
        if(doesEquipmentExist){
            return res.status(409).json({error: 'Equipment already exists. Please enter a new equipment.'});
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

module.exports = router;