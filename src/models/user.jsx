const mongoose = require('mongoose'); // Use require if you are using CommonJS
const { Schema } = mongoose;

// Define the schema
const userSchema = new Schema({
    name: {
        type: String,
        required: true // optional, but recommended
    },
    phone: {
        type: Number,
        required: true
    }
});

// Create the model
const User = mongoose.model('User', userSchema); // <-- typo fixed: 'modal' → 'model'

module.exports = User; // export the model