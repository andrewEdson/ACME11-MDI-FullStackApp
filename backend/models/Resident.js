const mongoose = require('mongoose');

const residentSchema = new mongoose.Schema({
    name: { type: String, required: true},
    dateOfBirth: {type: Date, required: true},
    age: {type: Number, required: true},
    roomNumber: {type: String, required: true}
});


module.exports = mongoose.model('Resident', residentSchema);

// TODO: find out more info for this schema