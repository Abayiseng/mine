const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const db = require('../config/db'); // Using your exact path

const router = express.Router();

router.post('/register', (req, res) => {
    // Read email and password from React
    console.log('Received registration request body:', req.body); // Add this line for debugging
    const { email, password } = req.body; 
    
    // Add validation to ensure email and password are provided
    if (!email || !password) {
        console.log("Registration failed: Missing email or password");
        return res.status(400).send("Email and password are required.");
    }

    // Hash the password only if it's defined
    const hpassword = bcrypt.hashSync(password, 10);
    
    // Still inserts into UserName and Password database columns
    const sql = "INSERT INTO Shopkeeper (email, password) VALUES (?, ?)";
    
    db.query(sql, [email, hpassword], (err, result) => {
        if (err) {
            console.log("error registration failed", err);
            res.status(500).send("Registration failed");
        } else {
            res.send("Registration successful");
        }
    });
});

module.exports = router;