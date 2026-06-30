import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AddProduct from "./AddProduct"; 
import ProductInForm from "./ProductInForm"; 
import ProductOutForm from "./ProductOutForm";
import InventoryReport from "./InventoryReport"; 
import Footer from "./Footer";

function Dashboard() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState("overview");

    const handleLogout = () => {
        alert("Logged out successfully");
        navigate("/login");
    };

    return (
        <div className="flex h-screen w-full bg-slate-50 font-sans text-slate-900 overflow-hidden">
            {/* 1. Sidebar Navigation */}
            <div className="w-72 bg-slate-900 text-white p-6 flex flex-col shadow-2xl z-20">
                <div className="flex items-center gap-3 mb-10 px-2">
                    <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 118 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                        Berwa Shop
                    </h2>
                </div>

                <nav className="flex-grow">
                    <ul className="space-y-4">
                        {[
                            { id: "overview", label: "Overview", icon: "M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z M20.488 9H15V3.512A9.025 9.001 0 0120.488 9z" },
                            { id: "products", label: "Registry", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
                            { id: "stockIn", label: "Stock In", icon: "M19 14l-7 7m0 0l-7-7m7 7V3" },
                            { id: "stockOut", label: "Stock Out", icon: "M5 10l7-7m0 0l7 7m-7-7v18" },
                            { id: "reports", label: "Reports", icon: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
                        ].map((item) => (
                            <li key={item.id}>
                                <button 
                                    onClick={() => setActiveTab(item.id)} 
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                                        activeTab === item.id 
                                            ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 font-semibold" 
                                            : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                    }`}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${activeTab === item.id ? "text-white" : "text-slate-500 group-hover:text-indigo-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                                    </svg>
                                    {item.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>

                <button 
                    onClick={handleLogout} 
                    className="mt-auto flex items-center justify-center gap-2 bg-slate-800/50 p-4 rounded-xl hover:bg-rose-600/20 hover:text-rose-500 transition-all text-slate-400 border border-slate-700/50 hover:border-rose-500/50"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                </button>
            </div>

            {/* 2. Main Content Window */}
            <div className="flex-1 overflow-y-auto bg-slate-50/50 relative flex flex-col">
                <div className="p-10 flex-grow">
                <header className="flex justify-between items-center mb-10 pb-6 border-b border-slate-200/60">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 tracking-tight capitalize">
                            {activeTab} Dashboard
                        </h1>
                        <p className="text-slate-500 text-sm mt-1 font-medium">Welcome back, Shopkeeper</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-2">
                            <div className="w-8 h-8 rounded-full border-2 border-white bg-indigo-100 flex items-center justify-center text-indigo-700 text-xs font-bold uppercase">BS</div>
                        </div>
                        <span className="bg-emerald-500/10 text-emerald-600 px-4 py-1.5 rounded-full text-xs font-bold border border-emerald-500/20 shadow-sm flex items-center gap-2">
                            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                            Live Session
                        </span>
                    </div>
                </header>

                {/* Tab Views */}
                {activeTab === "overview" && (
                    <div className="animate-in fade-in duration-500">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200/60 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-indigo-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-slate-500 font-bold text-xs uppercase tracking-widest mb-4">Stock In Value</h3>
                                <div className="flex items-baseline gap-2">
                                    <p className="text-4xl font-black text-slate-900">0</p>
                                    <span className="text-slate-400 font-bold text-lg">RWF</span>
                                </div>
                                <div className="mt-4 flex items-center text-xs text-emerald-600 font-bold bg-emerald-50 w-fit px-2 py-1 rounded">
                                    ↑ 0.0% this month
                                </div>
                            </div>
                            
                            <div className="bg-indigo-600 p-8 rounded-2xl shadow-xl shadow-indigo-200 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 118 0v4M5 9h14l1 12H4L5 9z" />
                                    </svg>
                                </div>
                                <h3 className="text-indigo-200 font-bold text-xs uppercase tracking-widest mb-4">Total Revenue</h3>
                                <div className="flex items-baseline gap-2">
                                    <p className="text-4xl font-black text-white">0</p>
                                    <span className="text-indigo-300 font-bold text-lg">RWF</span>
                                </div>
                                <div className="mt-4 flex items-center text-xs text-white/80 font-medium">
                                    No transactions recorded yet
                                </div>
                            </div>

                            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200/60 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-slate-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                    </svg>
                                </div>
                                <h3 className="text-slate-500 font-bold text-xs uppercase tracking-widest mb-4">Inventory Units</h3>
                                <div className="flex items-baseline gap-2">
                                    <p className="text-4xl font-black text-slate-900">0</p>
                                    <span className="text-slate-400 font-bold text-lg">Units</span>
                                </div>
                                <div className="mt-4">
                                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                        <div className="bg-indigo-500 h-full w-[0%]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "products" && (
                    <div>
                        <h2 className="text-xl font-bold text-slate-700 mb-2">Product Registry</h2>
                        <p className="text-slate-500 mb-6">Manage your core product catalog here.</p>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                            <AddProduct />
                        </div>
                    </div>
                )}

                {activeTab === "stockIn" && (
                    <div>
                        <h2 className="text-xl font-bold text-slate-700 mb-2">Stock-In Logs</h2>
                        <p className="text-slate-500 mb-6">Record incoming inventory batches.</p>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                            <ProductInForm />
                        </div>
                    </div>
                )}

                {activeTab === "stockOut" && (
                    <div>
                        <h2 className="text-xl font-bold text-slate-700 mb-2">Stock-Out Logs</h2>
                        <p className="text-slate-500 mb-6">Log sales and items leaving inventory.</p>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                            <ProductOutForm />
                        </div>
                    </div>
                )}

                {/* DYNAMIC VIEW MOUNT FOR THE INVENTORY LOG REPORT CARD */}
                {activeTab === "reports" && (
                    <div className="animate-in slide-in-from-bottom duration-500">
                        <InventoryReport />
                    </div>
                )}
                </div>

                {/* HIGH DESIGNED FOOTER */}
                <Footer />
            </div>
        </div>
    );
}

export default Dashboard;