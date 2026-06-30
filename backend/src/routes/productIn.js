const express = require('express');
const router = express.Router();
const db = require('../config/db');

// =========================================================================

// =========================================================================
router.get('/products', (req, res) => {

    const sql = `
        SELECT p.ProductCode, p.ProductName,
               (SELECT pin.UniquePrice 
                FROM ProductIn pin 
                WHERE pin.ProductCode = p.ProductCode 
                ORDER BY pin.Date DESC, pin.id DESC LIMIT 1) AS LastStockInPrice
        FROM Product p
    `;
    
    db.query(sql, (err, results) => {
        if (err) {
            console.log("Error fetching products with prices:", err);
            return res.status(500).send("Database error while fetching products");
        }
        res.json(results); 
    });
});

router.post('/productin', (req, res) => {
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
        const insertSql = "INSERT INTO ProductIn (ProductCode, Date, Quantity, UniquePrice, TotalPrice) VALUES (?, ?, ?, ?, ?)";

        db.query(insertSql, [ProductCode, Date, Quantity, UniquePrice, TotalPrice], (err, result) => {
            if (err) {
                console.log("Error inserting ProductIn data:", err);
                res.status(500).send("Failed to log stock-in entry");
            } else {
                res.send("Product logged in stock successfully");
            }
        });
    });
});

module.exports = router;