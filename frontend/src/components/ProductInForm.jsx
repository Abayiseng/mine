import React, { useState, useEffect } from "react";
import axios from "axios";
import StockInReport from "./StockInReport";

function ProductInForm() {
    const [productCode, setProductCode] = useState("");
    const [date, setDate] = useState("");
    const [quantity, setQuantity] = useState("");
    const [uniquePrice, setUniquePrice] = useState("");
    

    const [productList, setProductList] = useState([]);
    const [loadingProducts, setLoadingProducts] = useState(true);

    const [refreshKey, setRefreshKey] = useState(0);

   
    useEffect(() => {
        const fetchProducts = async () => {
            try {
               
                const response = await axios.get("http://localhost:5000/API/products");
                setProductList(response.data);
                setLoadingProducts(false);
            } catch (error) {
                console.error("Error fetching product codes registry:", error);
                setLoadingProducts(false);
            }
        };

        fetchProducts();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post("http://localhost:5000/API/productin", {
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
            console.error("Error logging stock-in entry:", error);
            if (error.response && error.response.status === 400) {
                alert(error.response.data);
            } else {
                alert("Failed to log stock-in entry. Server error.");
            }
        }
    };

    return (
        <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Log Stock-In Entry</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                
                {/* Product Code Dropdown Selection */}
                <div>
                    <label htmlFor="productCodeIn" className="block text-sm font-medium text-slate-700 mb-1">Product Code:</label>
                    <select
                        id="productCodeIn"
                        value={productCode}
                        onChange={(e) => setProductCode(e.target.value)}
                        required
                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all bg-white text-slate-700"
                    >
                        <option value="" disabled>
                            {loadingProducts ? "Loading registry options..." : "-- Select Product Code --"}
                        </option>
                        {productList.map((product) => (
                            <option key={product.ProductCode} value={product.ProductCode}>
                                {product.ProductCode} {product.ProductName ? `- ${product.ProductName}` : ""}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label htmlFor="dateReceived" className="block text-sm font-medium text-slate-700 mb-1">Date Received:</label>
                    <input
                        type="date"
                        id="dateReceived"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700"
                    />
                </div>

                <div>
                    <label htmlFor="quantityIn" className="block text-sm font-medium text-slate-700 mb-1">Quantity:</label>
                    <input
                        type="number"
                        id="quantityIn"
                        value={quantity}
                        placeholder="e.g., 50"
                        onChange={(e) => setQuantity(e.target.value)}
                        required
                        min="1"
                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700"
                    />
                </div>

                <div>
                    <label htmlFor="uniquePriceIn" className="block text-sm font-medium text-slate-700 mb-1">Unique Price (RWF):</label>
                    <input
                        type="number"
                        id="uniquePriceIn"
                        step="0.01"
                        value={uniquePrice}
                        placeholder="Price per single item"
                        onChange={(e) => setUniquePrice(e.target.value)}
                        required
                        min="0"
                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700"
                    />
                </div>

                {quantity && uniquePrice && (
                    <div className="md:col-span-2 p-3 bg-emerald-50 rounded-lg text-emerald-700 border border-emerald-100 text-sm font-medium">
                        <strong>Estimated Total Price: </strong> 
                        {(Number(quantity) * Number(uniquePrice)).toLocaleString()} RWF
                    </div>
                )}

                <button type="submit" className="md:col-span-2 w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-colors shadow-md mt-4">
                    📥 Save Stock-In Log
                </button>
            </form>

            {/* Inline Report Table */}
            <div className="mt-16 pt-8 border-t border-slate-200">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">📜 Stock-In Transaction History</h3>
                <StockInReport refreshKey={refreshKey} />
            </div>
        </div>
    );
}

export default ProductInForm;