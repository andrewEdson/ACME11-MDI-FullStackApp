const express = require('express');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const router = express.Router();

// GET route to get all users (Admin only)
router.get('/', async (req, res) => { // for context the user route is appended in server.js
    try {
        const users = await User.find().select('-password'); // Exclude password from results
        res.status(200).json({ 
            message: 'User(s) retrieved successfully', 
            data: users
        });
    } catch (error) {
        res.status(500).json({ error: `Server Error: ${error}` });
    }
});

// POST route to register a new user
router.post('/register', async (req, res) => {
    const { firstName, lastName, username, password, role, dateOfBirth } = req.body;

    try {
        // Check if user already exists
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        // Hashing the password 
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create a new user
        const newUser = new User({
            firstName,
            lastName,
            username, 
            password: hashedPassword, 
            role,
            dateOfBirth, 
        });

        // Save the user to the database
        const savedUser = await newUser.save();

        res.status(200).json({
            message: `User ${savedUser.username} has been registered successfully`,
            data: { username: savedUser.username, role: savedUser.role }
        });
    } catch (error) {
        res.status(400).json({ error: `Bad Request: ${error}` });
    }
});


// POST route for user login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        // Check if user exists
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        // Check if password is correct
        const isMatch = await user.matchPassword(password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        // Generate a JWT token
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
            expiresIn: '1h',
        });

        res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                username: user.username,
                role: user.role,
            }
        });
    } catch (error) {
        res.status(500).json({ error: `Server Error: ${error}` });
    }
});

module.exports = router;
