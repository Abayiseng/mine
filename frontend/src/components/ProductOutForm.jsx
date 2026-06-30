import React, { useState, useEffect } from "react";
import axios from "axios";
import StockOutReport from "./StockOutReport";

function ProductOutForm() {
    const [productCode, setProductCode] = useState("");
    const [date, setDate] = useState("");
    const [quantity, setQuantity] = useState("");
    const [uniquePrice, setUniquePrice] = useState("");
    
    const [productList, setProductList] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(true);

    // Refresh key to trigger re-fetch of the report under the form
    const [refreshKey, setRefreshKey] = useState(0);

    // Fetch products with their stock-in prices when page loads
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get("http://localhost:5000/API/products");
                setProductList(response.data);
                setLoadingProducts(false);
            } catch (error) {
                console.error("Error fetching product data:", error);
                setLoadingProducts(false);
            }
        };

        fetchProducts();
    }, []);

    // Handle change when a product is selected from the dropdown menu
    const handleProductChange = (e) => {
        const selectedCode = e.target.value;
        setProductCode(selectedCode);

        // Find the selected product details from our list array
        const selectedProduct = productList.find(p => p.ProductCode === selectedCode);
        
        if (selectedProduct && selectedProduct.LastStockInPrice !== null) {
            // Automatically set the price state to the price from stock-in
            setUniquePrice(selectedProduct.LastStockInPrice);
        } else {
            // Clear or fallback to 0 if the product was never stocked in
            setUniquePrice("");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("http://localhost:5000/API/productout", {
                ProductCode: productCode,
                Date: date,
                Quantity: Number(quantity),
                UniquePrice: Number(uniquePrice)
            });

            alert(response.data);
            
            setProductCode("");
            setDate("");
            setQuantity("");
            setUniquePrice("");

            // Refresh the report list
            setRefreshKey(prev => prev + 1);
        } catch (error) {
            console.error("Error logging stock-out entry:", error);
            if (error.response && error.response.status === 400) {
                alert(error.response.data);
            } else {
                alert("Failed to log stock-out entry.");
            }
        }
    };

    return (
        <div className="max-w-5xl">
            <h2 className="text-xl font-bold text-slate-800 mb-4">Log Stock-Out Entry</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                
                {/* Product Dropdown selection */}
                <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Product Code:</label>
                    <select
                        value={productCode}
                        onChange={handleProductChange} /* Uses the new smart handler */
                        required
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-white"
                    >
                        <option value="" disabled>
                            {loadingProducts ? "Loading registry choices..." : "-- Select Product Code --"}
                        </option>
                        {productList.map((product) => (
                            <option key={product.ProductCode} value={product.ProductCode}>
                                {product.ProductCode} {product.ProductName ? `- ${product.ProductName}` : ""} 
                                {product.LastStockInPrice ? ` (${product.LastStockInPrice} RWF)` : " (No Stock-In Price)"}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Date Dispatched:</label>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Quantity Out:</label>
                    <input
                        type="number"
                        value={quantity}
                        placeholder="e.g., 5"
                        onChange={(e) => setQuantity(e.target.value)}
                        required
                        min="1"
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Unique Price (RWF):</label>
                    <input
                        type="number"
                        step="0.01"
                        value={uniquePrice}
                        placeholder="Auto-filled from stock-in price"
                        onChange={(e) => setUniquePrice(e.target.value)} /* Remains editable if price changes */
                        required
                        min="0"
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none transition-all bg-slate-50"
                    />
                </div>

                {quantity && uniquePrice && (
                    <div className="p-3 bg-rose-50 rounded-lg text-rose-700 border border-rose-100">
                        <strong>Estimated Total Value Out: </strong> 
                        {(Number(quantity) * Number(uniquePrice)).toLocaleString()} RWF
                    </div>
                )}

                <button type="submit" className="w-full bg-orange-600 text-white font-bold py-3 rounded-lg hover:bg-orange-700 transition-colors shadow-md mt-2">
                    📤 Save Stock-Out Log
                </button>
            </form>

            {/* Inline Report Table */}
            <div className="mt-12 border-t pt-8">
                <h3 className="text-lg font-bold text-slate-700 mb-4 flex items-center gap-2">📜 Stock-Out Transaction History</h3>
                <StockOutReport refreshKey={refreshKey} />
            </div>
        </div>
    );
}

export default ProductOutForm;