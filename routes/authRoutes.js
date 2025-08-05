const express = require("express");
const router = express.Router();
const User = require("../models/users")


router.get("/", (req, res) => {
    res.render("signup")

});

 router.post("/signup", async (req, res) => {
    try {
        const user = new User(req.body);
        let existingUser = await User.findOne({ email: req.body.email });
        if (existingUser) {
            return res.status(400).send("Email already Exists.");
        } else {
            await User.register(user, req.body.password, (err) => {
                if (err) {
                    throw err;
                }
                res.redirect("/login");
            });
        }
    } catch (error) {
        res.status(400).send("Sorry You were unable to signup");
    }
});
// Login page
router.get("/login", (req, res) => {
    res.render("login");
});

// Handle login by manually checking credentials
const bcrypt = require('bcryptjs');
router.post("/login", async (req, res) => {
    try {
        const user = await User.findOne({ username: req.body.username });
        if (!user) {
            return res.render('login', { error: 'Invalid username or password' });
        }
        // Compare password
        const isMatch = await bcrypt.compare(req.body.password, user.password);
        if (!isMatch) {
            return res.render('login', { error: 'Invalid username or password' });
        }
        req.session.user = user;
        return res.redirect('/farmerDash');
    } catch (err) {
        return res.render('login', { error: 'An error occurred. Please try again.' });
    }
});



// Homepage (default)
router.get('/homepage', (req, res) => {
    res.render('homepage');
});
module.exports = router;
