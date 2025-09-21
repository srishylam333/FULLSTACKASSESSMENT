import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import Simulation from '../pages/Simulation';
import Drivers from '../pages/Drivers';
import RoutesPage from '../pages/RoutesPage';
import Orders from '../pages/Orders';

const AppRoutes = () => {
    return (
        <>
            <nav style={{ background: '#1976d2', padding: '1em', marginBottom: 24 }}>
                <Link to="/dashboard" style={{ color: '#fff', marginRight: 16 }}>Dashboard</Link>
                <Link to="/simulation" style={{ color: '#fff', marginRight: 16 }}>Simulation</Link>
                <Link to="/drivers" style={{ color: '#fff', marginRight: 16 }}>Drivers</Link>
                <Link to="/routes" style={{ color: '#fff', marginRight: 16 }}>Routes</Link>
                <Link to="/orders" style={{ color: '#fff' }}>Orders</Link>
            </nav>
            <Routes>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/simulation" element={<Simulation />} />
                <Route path="/drivers" element={<Drivers />} />
                <Route path="/routes" element={<RoutesPage />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/" element={<Dashboard />} />
            </Routes>
        </>
    );
};

export default AppRoutes;