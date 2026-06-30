import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard"; // Assuming you have a Dashboard component

// 1. A simple helper component to guard our private routes
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token"); // Checks if the shopkeeper is logged in
  
  if (!token) {
    // If there is no token, send them to the login screen
    return <Navigate to="/login" replace />;
  }
  
  // If the token exists, allow them to view the component (Dashboard)
  return children;
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-100">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;