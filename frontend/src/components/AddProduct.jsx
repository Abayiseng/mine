import React from "react";
import axios from "axios";
import { useState } from "react";

function AddProduct() {
    const [productCode, setProductCode] = useState("");
    const [productName, setProductName] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
           
            await axios.post("http://localhost:5000/API/products", { 
                ProductCode: productCode, 
                ProductName: productName 
            });
            
            alert("Product registered successfully");
            setProductCode("");
            setProductName("");
        } catch (error) {
            console.error("Error inserting main product:", error);
            alert("Failed to create product registry");
        }
    };

    return (
        <div className="max-w-lg mx-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Register New Product</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                    <label htmlFor="productCode" className="block text-sm font-medium text-slate-700 mb-1">Product Code:</label>
                    <input
                        type="text"
                        id="productCode"
                        value={productCode}
                        placeholder="e.g., PROD001"
                        onChange={(e) => setProductCode(e.target.value)}
                        required
                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700"
                    />
                </div>
                <div>
                    <label htmlFor="productName" className="block text-sm font-medium text-slate-700 mb-1">Product Name:</label>
                    <input
                        type="text"
                        id="productName"
                        value={productName}
                        placeholder="e.g., Leather Shoes"
                        onChange={(e) => setProductName(e.target.value)}
                        required
                        className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700"
                    />
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-colors shadow-md mt-4">
                    Register Product
                </button>
            </form>
        </div>
    );
}

export default AddProduct;