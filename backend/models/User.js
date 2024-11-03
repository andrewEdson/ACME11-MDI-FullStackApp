const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    firstName: {type: String, required: true},
    lastName: {type: String, required: true},
    username: {type: String, required: true, unique: true},
    email: { type: String, required: true, unique: true },
    password: {type: String, required: true},
    dateOfBirth: {type: Date, required: true},
    role: {
        type: String,
        enum: ['manager', 'maintenanceSupervisor', 'caregiver'],
        required: true
    },
    resetPasswordToken: {type: String},
    resetPasswordExpires: {type: Date},
}, {timestamps: true});


// virtual property to calculate age from dateOfBirth
userSchema.virtual('age').get(function (){
    const today = new Date();
    const birthDate = new Date(this.dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate()))
    {
        age --;
    }

    return age;
});

// ensuring virtuals are included when converting documents to JSON
userSchema.set('toJSON', {virtuals: true});
userSchema.set('toObject', {virtuals: true});

module.exports = mongoose.model('User', userSchema);