import React from "react";
import axios from "axios";
import { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Updated to match your backend destructured variables exactly!
            await axios.post("http://localhost:5000/API/register", { 
                UserName: email, 
                Password: password 
            });
            
            alert("register successfully");
            setEmail("");
            setPassword("");
        } catch (error) {
            console.error("register failed", error);
            alert("register failed");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-50">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md border border-slate-200">
                <h2 className="text-2xl font-bold text-slate-800 mb-8 text-center">Create Account</h2>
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
                        placeholder="Create Password"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-700"
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition-colors shadow-md mt-4">Register</button>
                    <p className="text-center text-slate-600 mt-6 text-sm">Already have an account? <Link to="/login" className="text-indigo-600 font-semibold hover:underline">Login here</Link></p>
                </form>
            </div>
        </div>
    );
}

export default Register;