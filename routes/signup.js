const express = require('express')
const router = express.Router()
const datauser = require('../models/users')
const bcrypt = require('bcryptjs') // Add this line


router.post('/', async (req, res) => {
    try {
        
        const hashedPassword = await bcrypt.hash(req.body.password, 10);


        const newUser = new datauser({
            username: req.body.username,
            password: hashedPassword,
            phoneNumber: req.body.phoneNumber,
            email: req.body.email
        });

        
        await newUser.save();
        
        res.redirect('/login');
        
    } catch (err) {
        res.render('signup', { error: 'Signup failed. Please try again.' });
    }
});

module.exports = router