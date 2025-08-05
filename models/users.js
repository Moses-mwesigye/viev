const mongoose = require('mongoose')
const signup = require('../routes/signup')
const passportlocalmongoose = require('passport-local-mongoose')


const joinedSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    phoneNumber: {
        type: String,
        required: false
    },
    email: {
        type: String,
        required: false
    }
});

// Add passport-local-mongoose plugin
joinedSchema.plugin(passportlocalmongoose);




module.exports = mongoose.model('users',joinedSchema)