import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, LogOut, User, ArrowDownCircle, ArrowUpCircle, PieChart, History } from 'lucide-react';

const Sidebar = ({ onLogout }) => {
    const sidebarStyle = {
        width: '250px',
        backgroundColor: 'var(--bg-card)',
        borderRight: '1px solid var(--border-color)',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        padding: '1.5rem',
        position: 'sticky',
        top: 0,
    };

    const logoStyle = {
        fontSize: '1.5rem',
        fontWeight: 'bold',
        color: 'var(--accent-primary)',
        marginBottom: '3rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
    };

    const navStyle = {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        flex: 1,
    };

    const linkStyle = ({ isActive }) => ({
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1rem',
        borderRadius: 'var(--radius-sm)',
        color: isActive ? 'var(--bg-dark)' : 'var(--text-secondary)',
        backgroundColor: isActive ? 'var(--accent-primary)' : 'transparent',
        fontWeight: isActive ? '600' : '400',
        transition: 'all 0.2s ease',
    });

    const logoutBtnStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.75rem 1rem',
        color: 'var(--accent-danger)',
        backgroundColor: 'transparent',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-sm)',
        cursor: 'pointer',
        marginTop: 'auto',
        width: '100%',
        justifyContent: 'center',
    };

    return (
        <aside style={sidebarStyle}>
            <div style={logoStyle}>
                <Package size={28} />
                <span>LogiStock</span>
            </div>

            <nav style={navStyle}>
                <NavLink to="/dashboard" style={linkStyle}>
                    <LayoutDashboard size={20} />
                    Painel
                </NavLink>
                <NavLink to="/products" style={linkStyle}>
                    <Package size={20} />
                    Produtos
                </NavLink>
                <NavLink to="/entry" style={linkStyle}>
                    <ArrowDownCircle size={20} />
                    Entradas
                </NavLink>
                <NavLink to="/exit" style={linkStyle}>
                    <ArrowUpCircle size={20} />
                    Saídas
                </NavLink>
                <NavLink to="/stock" style={linkStyle}>
                    <PieChart size={20} />
                    Estoque
                </NavLink>
                <NavLink to="/movements" style={linkStyle}>
                    <History size={20} />
                    Movimentações
                </NavLink>
                <NavLink to="/profile" style={linkStyle}>
                    <User size={20} />
                    Perfil
                </NavLink>
            </nav>

            <button style={logoutBtnStyle} onClick={onLogout}>
                <LogOut size={20} />
                Sair
            </button>
        </aside>
    );
};

export default Sidebar;
