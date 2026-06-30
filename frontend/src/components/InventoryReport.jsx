import React, { useState, useEffect } from "react";
import axios from "axios";

function InventoryReport() {
    const [reportData, setReportData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

   
    const [editingItem, setEditingItem] = useState(null);
    const [editedName, setEditedName] = useState("");

    useEffect(() => {
        fetchReportMetrics();
    }, []);

    // FETCH FUNCTION
    const fetchReportMetrics = async () => {
        try {
            const response = await axios.get("http://localhost:5000/API/reports/inventory");
            setReportData(Array.isArray(response.data) ? response.data : []);
            setLoading(false);
        } catch (err) {
            console.error("Error pulling report data metrics:", err);
            setError("Failed to compile system inventory report metrics.");
            setLoading(false);
        }
    };

    // DELETE FUNCTION
    const handleDelete = async (productCode) => {
        console.log("Attempting to delete product with code:", productCode);
        const confirmDelete = window.confirm("Are you sure you want to delete this product?");
        
        if (!confirmDelete) return;

        try {
            await axios.delete(`http://localhost:5000/API/reports/inventory/${productCode}`);

            // REMOVE ITEM FROM UI
            setReportData((prevData) =>
                prevData.filter((item) => String(item.ProductCode) !== String(productCode))
            );

            alert("Product deleted successfully.");
        } catch (err) {
            console.error("Delete failed:", err);
            alert("Failed to delete product.");
        }
    };

    // START UPDATE
    const handleEdit = (item) => {
        console.log("Entering edit mode for:", item);
        setEditingItem(item.ProductCode);
        setEditedName(item.ProductName);
    };

    // SAVE UPDATE
    const handleUpdate = async (productCode) => {
        console.log("Saving update for product:", productCode, "New Name:", editedName);
        try {
            await axios.put(
                `http://localhost:5000/API/reports/inventory/${productCode}`,
                {
                    ProductName: editedName,
                }
            );

            // UPDATE UI
            setReportData((prevData) =>
                prevData.map((item) =>
                    String(item.ProductCode) === String(productCode)
                        ? { ...item, ProductName: editedName }
                        : item
                )
            );

            setEditingItem(null);
            alert("Product updated successfully.");
        } catch (err) {
            console.error("Update failed:", err);
            alert("Failed to update product.");
        }
    };

    // Summary calculation aggregates
    const metricsSummary = reportData.reduce(
        (acc, item) => {
            acc.totalInValue += Number(item.TotalInValue || 0);
            acc.totalOutValue += Number(item.TotalOutValue || 0);
            acc.currentStockQuantity += Number(item.CurrentStock || 0);
            return acc;
        },
        { totalInValue: 0, totalOutValue: 0, currentStockQuantity: 0 }
    );

    // Helper function to make the MySQL date look clean on screen
    const formatDate = (dateString) => {
        if (!dateString) return "No sales yet";
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const handlePrintBill = (item) => {
        const billContent = `
            BERWA SHOP - PRODUCT SUMMARY
            ----------------------------
            Date: ${new Date().toLocaleDateString()}
            Product Code: ${item.ProductCode}
            Product Name: ${item.ProductName || "N/A"}
            
            STATISTICS:
            Total Quantity Received: ${item.TotalQtyIn || 0}
            Total Quantity Sold:     ${item.TotalQtyOut || 0}
            Current Stock Balance:   ${item.CurrentStock || 0}
            Total Revenue Generated: ${Number(item.TotalOutValue || 0).toLocaleString()} RWF
            
            Status: ${item.CurrentStock <= 5 ? "LOW STOCK ALERT" : "GOOD"}
            ----------------------------
            Thank you for using Berwa Systems.
        `;
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`<pre style="font-family: monospace; padding: 40px; font-size: 16px; line-height: 1.5;">${billContent}</pre>`);
        printWindow.document.close();
        printWindow.print();
    };

    if (loading) return <div style={{ padding: "20px" }}>Compiling active inventory records data metrics...</div>;
    if (error) return <div className="p-5 text-red-600 font-medium">{error}</div>;

    return (
        <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden animate-in fade-in duration-700">
            <div className="p-10 border-b border-slate-100 bg-[#fcfcfd]">
                <h2 className="text-xl font-black text-slate-900 tracking-tight">Inventory Data Matrix</h2>
                <p className="text-slate-400 text-sm font-medium">Real-time stock level aggregation</p>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                    <thead className="bg-[#fcfcfd] text-slate-400 text-left border-b border-slate-100">
                        <tr>
                            <th className="px-8 py-5 font-black uppercase tracking-widest text-[10px]">Code</th>
                            <th className="px-8 py-5 font-black uppercase tracking-widest text-[10px]">Product Name</th>
                            <th className="px-8 py-5 font-black uppercase tracking-widest text-[10px] text-right">Activity</th>
                            <th className="px-8 py-5 font-black uppercase tracking-widest text-[10px] text-right">Revenue</th>
                            <th className="px-8 py-5 font-black uppercase tracking-widest text-[10px] text-center">Last Sale</th>
                            <th className="px-8 py-5 font-black uppercase tracking-widest text-[10px] text-right">Balance</th>
                            <th className="px-8 py-5 font-black uppercase tracking-widest text-[10px] text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {reportData.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="p-20 text-center text-slate-300 font-medium italic">
                                    No transaction logs recorded in system database.
                                </td>
                            </tr>
                        ) : (
                            reportData.map((item, index) => {
                                const currentStock = Number(item.CurrentStock || 0);
                                return (
                                    <tr key={item.ProductCode || index} className="group hover:bg-slate-50 transition-all duration-200">
                                        <td className="px-8 py-6 font-mono font-black text-slate-400 group-hover:text-indigo-500">
                                            {item.ProductCode}
                                        </td>
                                        <td className="px-8 py-6">
                                            {editingItem === item.ProductCode ?
                                                <form className="flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); handleUpdate(item.ProductCode); }}>
                                                    <input
                                                        type="text"
                                                        value={editedName}
                                                        onChange={(e) => setEditedName(e.target.value)}
                                                        className="border-2 border-indigo-500 rounded-lg px-3 py-2 text-sm focus:outline-none bg-white shadow-sm w-48"
                                                    />
                                                    <button type="submit" className="bg-indigo-600 text-white p-2 rounded-lg hover:bg-indigo-700 transition-all shadow-md">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                                                    </button>
                                                    <button type="button" onClick={() => setEditingItem(null)} className="bg-slate-200 text-slate-600 p-2 rounded-lg hover:bg-slate-300 transition-all">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                                                    </button>
                                                </form> : (
                                                    <span className="font-bold text-slate-800 tracking-tight">{item.ProductName || "N/A"}</span>
                                                )}
                                        </td>
                                        <td className="px-8 py-6 text-right font-medium">
                                            <span className="text-emerald-500 font-black">+{item.TotalQtyIn || 0}</span>
                                            <span className="mx-2 text-slate-200">/</span>
                                            <span className="text-rose-400 font-black">-{item.TotalQtyOut || 0}</span>
                                        </td>
                                        <td className="px-8 py-6 text-right font-black text-slate-900">
                                            {Number(item.TotalOutValue || 0).toLocaleString()} <span className="text-[10px] text-slate-300">RWF</span>
                                        </td>
                                        <td className="px-8 py-6 text-center text-slate-400 font-bold text-[10px] uppercase">
                                            {formatDate(item.LastStockOutDate)}
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <span className={`inline-block px-3 py-1 rounded-full font-black text-xs ${currentStock <= 5 ? "bg-rose-50 text-rose-600 border border-rose-100" : "bg-emerald-50 text-emerald-600 border border-emerald-100"}`}>
                                                {currentStock} {currentStock <= 5 && "⚠️ LOW"}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-center">
                                            {editingItem === item.ProductCode ? null : ( 
                                                <div className="flex gap-1 justify-center transition-opacity">
                                                    <button onClick={() => handlePrintBill(item)} className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all" title="Generate Bill">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                                                    </button>
                                                    <button onClick={() => handleEdit(item)} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all" title="Edit">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                                    </button>
                                                    <button onClick={() => handleDelete(item.ProductCode)} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all" title="Delete">
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default InventoryReport;