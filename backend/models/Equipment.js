const mongoose = require("mongoose");

const equipmentSchema = new mongoose.Schema({
    name: {type: String, required: true},
    type: {type: String, required: true},
    status: {
                type: String,
                enum: ['Available', 'In Use', 'Maintenance', 'Broken', 'Reserved'], 
                default: 'Available'},
    maintenanceDate: {type: String},
    // residentID: {type: mongoose.Schema.Types.ObjectId, ref: 'Resident'},
    residentID: {type: String},
    location: {type: String, required: true},
    notes: {type: String}
});


module.exports = mongoose.model('Equipment', equipmentSchema);
