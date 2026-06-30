const express = require('express');
const router = express.Router();
const db = require('../config/db'); // Using your exact path pattern

// POST endpoint to add a new product to the main registry
router.post('/products', (req, res) => {
    const { ProductCode, ProductName } = req.body;

    const sql = "INSERT INTO Product (ProductCode, ProductName) VALUES (?, ?)";
    db.query(sql, [ProductCode, ProductName], (err, result) => {
        if (err) {
            console.log("Error inserting main product:", err);
            res.status(500).send("Failed to create product registry");
        } else {
            res.send("Product registered successfully");
        }
    });
});

module.exports = router;