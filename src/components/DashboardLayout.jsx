import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const DashboardLayout = ({ onLogout }) => {
    const containerStyle = {
        display: 'flex',
        minHeight: '100vh',
    };

    const mainStyle = {
        flex: 1,
        padding: '2rem',
        backgroundColor: 'var(--bg-dark)',
        overflowY: 'auto',
    };

    return (
        <div style={containerStyle}>
            <Sidebar onLogout={onLogout} />
            <main style={mainStyle}>
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;
