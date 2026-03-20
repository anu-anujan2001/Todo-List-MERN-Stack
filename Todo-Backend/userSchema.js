const mongoose = require('mongoose');

// Define a schema and model for user data
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    }
});
exports.userSchema = userSchema;
