const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    firstName: {type: String, required: true},
    lastName: {type: String, required: true},
    username: {type: String, required: true, unique: true},
    dateOfBirth: {type: Date, required: true},
    password: {type: String, required: true},
    role: {
        type: String,
        enum: ['admin', 'resident'],
        required: true
    },
    residentDetails: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Resident'
    }, // only populated if the user is a resident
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


// Password hashing before saving the user 
userSchema.pre('save', async function(next) {
    if(!this.isModified('password')) 
        return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
})


userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

// ensuring virtuals are included when converting documents to JSON
userSchema.set('toJSON', {virtuals: true});
userSchema.set('toObject', {virtuals: true});

module.exports = mongoose.model('User', userSchema);