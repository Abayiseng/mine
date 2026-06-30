
import React from "react";
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    
    const navigate = useNavigate(); 

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        console.log("Sending to login:", { email, password });
        try {
            const response = await axios.post("http://localhost:5000/API/login", { 
                email, 
                password 
            });
            
            localStorage.setItem("token", response.data.token || "true"); 
            
            alert("Login successful!");
            setEmail("");
            setPassword("");
            navigate("/dashboard");
        } catch (error) {
            console.error("Login failed:", error);
            const message = error.response?.data?.message || error.response?.data || "Server error. Please try again.";
            alert(`Login failed: ${message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-50">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md border border-slate-200">
                <h2 className="text-2xl font-bold text-slate-800 mb-8 text-center">Login to Berwa Shop</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="email"
                        value={email}
                        placeholder="Email Address"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700"
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        value={password}
                        placeholder="Password"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700"
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-colors shadow-md mt-4 disabled:bg-slate-400"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                    <p className="text-center text-slate-600 mt-6 text-sm">Don't have an account? <Link to="/register" className="text-indigo-600 font-semibold hover:underline">Register here</Link></p>
                </form>
            </div>
        </div>
    );
}

export default Login;