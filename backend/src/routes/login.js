const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const db = require('../config/db');

const router = express.Router();
router.post('/login', (req, res) => {
    const {email, password} = req.body;
  
const sql ="SELECT * FROM shopkeeper WHERE email = ? ";
    db.query(sql, [email], (err, result) => {
        if(err){
            console.log("error login failed", err)
            res.status(500).send("login failed");
        }
        else{
            res.send("Login successful");

        }
    });
});
module.exports = router;