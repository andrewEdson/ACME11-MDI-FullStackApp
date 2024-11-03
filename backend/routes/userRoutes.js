const express = require('express');
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const { check, validationResult } = require('express-validator');

const router = express.Router();

const validateUserRegistration = [
    check('firstName', 'First name is required').not().isEmpty(),
    check('lastName', 'Last name is required').not().isEmpty(),
    check('username', 'Username is required').not().isEmpty(),
    check('password', 'Password is required').not().isEmpty(),
    check('email', 'Email is required').isEmail(),
    check('role', 'Role is required').not().isEmpty(),
    check('dateOfBirth', 'Date of birth is required').not().isEmpty(),
];

// GET route to get all users (Admin only)
router.get('/', async (req, res) => {
    try {
        const users = await User.find().select('-password'); // Exclude password from results
        res.status(200).json({ 
            message: 'User(s) retrieved successfully', 
            data: users
        });
    } catch (error) {
        res.status(500).json({ error: `Server Error: ${error.message}` });
    }
});

// POST route to register a new user
router.post('/register', validateUserRegistration, async (req, res) => {
    const { firstName, lastName, username, password, role, dateOfBirth } = req.body;

    // Validate the request body
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    try {
        // Check if user already exists
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }

        // Check that required fields are provided (optional improvement)
        if (!firstName || !lastName || !username || !password || !role) {
            return res.status(400).json({ error: 'All required fields must be provided.' });
        }

        // Hash the password with bcrypt
        
        // Create and save the new user
        const newUser = new User({
            firstName,
            lastName,
            username, 
            role,
            dateOfBirth, 
        });

        const hashedPassword = await bcrypt.hash(password, 10);
        newUser.password = hashedPassword;

        const savedUser = await newUser.save();

        res.status(201).json({
            message: `User ${savedUser.username} has been registered successfully`,
            data: { username: savedUser.username, role: savedUser.role }
        });
    } catch (error) {
        res.status(500).json({ error: `Bad Request: ${error.message}` });
    }
});

// POST route for user login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        // Validate that both username and password are provided
        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password are required.' });
        }

        // Check if user exists
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ error: 'Username does not exist' });
        }
        const expectedPassword = user.password;

        // Compare password
        const isMatch = await bcrypt.compare(password, expectedPassword);
        if (!isMatch) {
            return res.status(400).json({ error: `Invalid password` });
        }

        // Generate JWT token if password is correct
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });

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
        res.status(500).json({ error: `Server Error: ${error.message}` });
    }
});

module.exports = router;
