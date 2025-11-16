import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./dashboard";
import DashboardReturn from "./dashboardreturn";
import ShoppingListDetail from "./ShoppingListDetail";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* reroute / na /dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" />} />
        
        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Dashboard-Return cesta */}
        <Route path="/dashboard-return" element={<DashboardReturn />} />

        {/* Detail seznamu */}
        <Route path="/shopping-list/:id" element={<ShoppingListDetail />} />

        {/* fallback route */}
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  );
}
