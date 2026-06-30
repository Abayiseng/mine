const express = require('express');
const router = express.Router();
const db = require('../config/db'); // Points to your database connection setup


router.get('/reports/inventory', (req, res) => {
    const reportSql = `
        SELECT 
            p.ProductCode, 
            p.ProductName,
            COALESCE(pin.TotalQtyIn, 0) AS TotalQtyIn,
            COALESCE(pin.TotalInValue, 0) AS TotalInValue,
            COALESCE(pout.TotalQtyOut, 0) AS TotalQtyOut,
            COALESCE(pout.TotalOutValue, 0) AS TotalOutValue,
            (COALESCE(pin.TotalQtyIn, 0) - COALESCE(pout.TotalQtyOut, 0)) AS CurrentStock,
            pout.LastStockOutDate
        FROM Product p
        LEFT JOIN (
            SELECT ProductCode, SUM(Quantity) AS TotalQtyIn, SUM(TotalPrice) AS TotalInValue
            FROM ProductIn GROUP BY ProductCode
        ) pin ON p.ProductCode = pin.ProductCode
        LEFT JOIN (
            SELECT ProductCode, SUM(Quantity) AS TotalQtyOut, SUM(TotalPrice) AS TotalOutValue, MAX(Date) AS LastStockOutDate
            FROM ProductOut GROUP BY ProductCode
        ) pout ON p.ProductCode = pout.ProductCode
    `;

    db.query(reportSql, (err, results) => {
        if (err) {
            console.log("Error evaluating backend aggregate report data query logic:", err);
            return res.status(500).send("Database report lookup failure.");
        }
        res.json(results);
    });
});
router.put('/reports/inventory/:productCode', (req, res) => {
    const productCode = req.params.productCode.trim();
    const { ProductName } = req.body;
    
    console.log(`Updating product ${productCode} with name: ${ProductName}`);

    const updateSql = "UPDATE Product SET ProductName = ? WHERE ProductCode = ?";
    db.query(updateSql, [ProductName, productCode], (err) => {
        if (err) {
            console.error("Failed to update product details for productCode:", productCode, err);
            return res.status(500).json({ error: "Failed to update product details." });
        }
        // Note: 0 affectedRows is okay if the user didn't change the name string
        res.json({ message: "Product updated successfully!" });
    });
});

// 3. DELETE: Delete a product and its transaction logs
router.delete('/reports/inventory/:productCode', (req, res) => {
    const productCode = req.params.productCode.trim();

    // Start a transaction to ensure atomicity
    db.beginTransaction(err => {
        if (err) {
            console.error("Failed to start transaction for productCode:", productCode, err);
            return res.status(500).json({ error: "Failed to start transaction." });
        }

        const deleteIn = "DELETE FROM ProductIn WHERE ProductCode = ?";
        const deleteOut = "DELETE FROM ProductOut WHERE ProductCode = ?";
        const deleteProduct = "DELETE FROM Product WHERE ProductCode = ?";

        db.query(deleteIn, [productCode], (err) => {
            if (err) return db.rollback(() => { console.error(err); res.status(500).json({ error: "Failed to delete Stock-In logs." }); });

            db.query(deleteOut, [productCode], (err) => {
                if (err) return db.rollback(() => { console.error(err); res.status(500).json({ error: "Failed to delete Stock-Out logs." }); });

                db.query(deleteProduct, [productCode], (err, result) => {
                    if (err) return db.rollback(() => { console.error(err); res.status(500).json({ error: "Failed to delete product." }); });

                    if (result.affectedRows === 0) {
                        return db.rollback(() => res.status(404).json({ message: "Product not found for deletion." }));
                    }

                    db.commit(err => {
                        if (err) return db.rollback(() => { console.error(err); res.status(500).json({ error: "Failed to commit transaction." }); });
                        res.json({ message: "Product and its history deleted successfully." });
                    });
                });
            });
        });
    });
});

// NEW: GET: Fetch all Stock-In transaction details
router.get('/reports/stockin', (req, res) => {
    const sql = `
        SELECT pin.*, p.ProductName 
        FROM ProductIn pin 
        JOIN Product p ON pin.ProductCode = p.ProductCode 
        ORDER BY pin.Date DESC
    `;
    db.query(sql, (err, results) => {
        if (err) {
            console.log("Error fetching stock-in list:", err);
            return res.status(500).send("Database error fetching stock-in logs.");
        }
        res.json(results);
    });
});

// NEW: GET: Fetch all Stock-Out transaction details
router.get('/reports/stockout', (req, res) => {
    const sql = `
        SELECT pout.*, p.ProductName 
        FROM ProductOut pout 
        JOIN Product p ON pout.ProductCode = p.ProductCode 
        ORDER BY pout.Date DESC
    `;
    db.query(sql, (err, results) => {
        if (err) {
            console.log("Error fetching stock-out list:", err);
            return res.status(500).send("Database error fetching stock-out logs.");
        }
        res.json(results);
    });
});

// DELETE: Remove a specific Stock-In record
router.delete('/reports/stockin/:id', (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM ProductIn WHERE id = ?";
    db.query(sql, [id], (err) => {
        if (err) return res.status(500).send("Error deleting stock-in entry.");
        res.json({ message: "Entry deleted successfully." });
    });
});

// PUT: Update a specific Stock-In record
router.put('/reports/stockin/:id', (req, res) => {
    const id = req.params.id;
    const { Quantity, UniquePrice } = req.body;
    const TotalPrice = Number(Quantity) * Number(UniquePrice);
    
    const sql = "UPDATE ProductIn SET Quantity = ?, UniquePrice = ?, TotalPrice = ? WHERE id = ?";
    db.query(sql, [Quantity, UniquePrice, TotalPrice, id], (err) => {
        if (err) return res.status(500).send("Error updating stock-in entry.");
        res.json({ message: "Entry updated successfully." });
    });
});

// DELETE: Remove a specific Stock-Out record
router.delete('/reports/stockout/:id', (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM ProductOut WHERE id = ?";
    db.query(sql, [id], (err) => {
        if (err) return res.status(500).send("Error deleting stock-out entry.");
        res.json({ message: "Entry deleted successfully." });
    });
});

// PUT: Update a specific Stock-Out record
router.put('/reports/stockout/:id', (req, res) => {
    const id = req.params.id;
    const { Quantity, UniquePrice } = req.body;
    const TotalPrice = Number(Quantity) * Number(UniquePrice);

    const sql = "UPDATE ProductOut SET Quantity = ?, UniquePrice = ?, TotalPrice = ? WHERE id = ?";
    db.query(sql, [Quantity, UniquePrice, TotalPrice, id], (err) => {
        if (err) return res.status(500).send("Error updating stock-out entry.");
        res.json({ message: "Entry updated successfully." });
    });
});

module.exports = router;