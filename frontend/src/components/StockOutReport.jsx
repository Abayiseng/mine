import React, { useState, useEffect } from "react";
import axios from "axios";

function StockOutReport({ refreshKey }) {
    const [data, setData] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [editQty, setEditQty] = useState("");
    const [editPrice, setEditPrice] = useState("");

    const fetchData = async () => {
        try {
            const response = await axios.get("http://localhost:5000/API/reports/stockout");
            setData(response.data);
        } catch (err) {
            console.error("Error fetching stock-out report:", err);
        }
    };

    useEffect(() => {
        fetchData();
    }, [refreshKey]);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this dispatch record?")) return;
        try {
            await axios.delete(`http://localhost:5000/API/reports/stockout/${id}`);
            fetchData();
        } catch (err) {
            alert("Failed to delete record.");
        }
    };

    const handleEdit = (item) => {
        setEditingId(item.id);
        setEditQty(item.Quantity);
        setEditPrice(item.UniquePrice);
    };

    const handleUpdate = async (id) => {
        try {
            await axios.put(`http://localhost:5000/API/reports/stockout/${id}`, {
                Quantity: Number(editQty),
                UniquePrice: Number(editPrice)
            });
            setEditingId(null);
            fetchData();
        } catch (err) {
            alert("Update failed.");
        }
    };

    return (
        <div className="overflow-x-auto rounded-lg border border-slate-200 shadow-sm">
            <table className="w-full text-sm text-left text-slate-500">
                <thead className="text-xs text-slate-700 uppercase bg-slate-50 border-b">
                    <tr>
                        <th className="px-4 py-3">Date</th>
                        <th className="px-4 py-3">Product</th>
                        <th className="px-4 py-3 text-right">Qty</th>
                        <th className="px-4 py-3 text-right">Price</th>
                        <th className="px-4 py-3 text-right">Total</th>
                        <th className="px-4 py-3 text-center">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                    {data.length === 0 ? (
                        <tr><td colSpan="6" className="p-4 text-center">No stock-out records found.</td></tr>
                    ) : (
                        data.map((item, idx) => (
                            <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                <td className="px-4 py-3 font-mono">{new Date(item.Date).toLocaleDateString()}</td>
                                <td className="px-4 py-3">
                                    <span className="font-medium text-slate-900">{item.ProductName}</span>
                                    <br /><span className="text-xs text-slate-400">{item.ProductCode}</span>
                                </td>
                                <td className="px-4 py-3 text-right">
                                    {editingId === item.id ? 
                                        <input type="number" className="w-20 border rounded px-1 text-right" value={editQty} onChange={(e) => setEditQty(e.target.value)} /> 
                                        : <span className="text-rose-600 font-bold">{item.Quantity}</span>
                                    }
                                </td>
                                <td className="px-4 py-3 text-right">
                                    {editingId === item.id ? 
                                        <input type="number" className="w-24 border rounded px-1 text-right" value={editPrice} onChange={(e) => setEditPrice(e.target.value)} /> 
                                        : <span>{Number(item.UniquePrice).toLocaleString()} RWF</span>
                                    }
                                </td>
                                <td className="px-4 py-3 text-right font-bold text-slate-900">{Number(item.TotalPrice).toLocaleString()} RWF</td>
                                <td className="px-4 py-3 text-center">
                                    {editingId === item.id ? (
                                        <div className="flex gap-2 justify-center">
                                            <button onClick={() => handleUpdate(item.id)} className="text-emerald-600 hover:underline font-bold">Save</button>
                                            <button onClick={() => setEditingId(null)} className="text-slate-400 hover:underline">Exit</button>
                                        </div>
                                    ) : (
                                        <div className="flex gap-3 justify-center">
                                            <button onClick={() => handleEdit(item)} title="Edit">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 hover:text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                </svg>
                                            </button>
                                            <button onClick={() => handleDelete(item.id)} title="Delete">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-rose-500 hover:text-rose-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default StockOutReport;