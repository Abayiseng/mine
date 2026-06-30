const express = require('express');
const router = express.Router();
const db = require('../config/db'); 


router.post('/productout', (req, res) => {
    const { ProductCode, Date, Quantity, UniquePrice } = req.body;


    const checkSql = "SELECT ProductCode FROM Product WHERE ProductCode = ?";
    
    db.query(checkSql, [ProductCode], (checkErr, checkResult) => {
        if (checkErr) {
            console.log("Database error during verification:", checkErr);
            return res.status(500).send("Internal server error");
        }
        
        
        if (checkResult.length === 0) {
            return res.status(400).send("Error: This Product Code does not exist in the main Product registry.");
        }

      
        const TotalPrice = Number(Quantity) * Number(UniquePrice);
        const insertSql = "INSERT INTO ProductOut (ProductCode, Date, Quantity, UniquePrice, TotalPrice) VALUES (?, ?, ?, ?, ?)";

        db.query(insertSql, [ProductCode, Date, Quantity, UniquePrice, TotalPrice], (err, result) => {
            if (err) {
                console.log("Error inserting ProductOut data:", err);
                res.status(500).send("Failed to log stock-out entry");
            } else {
                res.send("Product logged out of stock successfully");
            }
            
        });
    });
});

module.exports = router;