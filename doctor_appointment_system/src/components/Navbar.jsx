import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Calendar, LogOut, Shield, LayoutDashboard, UserPlus, LogIn, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav>
            <div className="container-fluid" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

                <Link to="/" className="logo" style={{ textDecoration: 'none' }}>
                    <Calendar className="logo-icon" size={32} />
                    <span>Doc Point</span>
                </Link>

                <div className="nav-links">
                    <button
                        onClick={toggleTheme}
                        className="btn btn-ghost"
                        style={{ padding: '8px', borderRadius: '50%' }}
                        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                    >
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    {user ? (
                        <>
                            {user.role === 'admin' && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(99, 102, 241, 0.1)', padding: '4px 12px', borderRadius: '12px', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
                                    <Shield size={16} color="var(--primary)" />
                                    <Link to="/admin" style={{ color: 'var(--text)', fontSize: '0.85rem', fontWeight: 600 }}>Master Control</Link>
                                    <span style={{ color: 'var(--glass-border)' }}>|</span>
                                    <Link to="/admin/doctors" style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600 }}>Specialists</Link>
                                    <span style={{ color: 'var(--glass-border)' }}>|</span>
                                    <Link to="/admin/users" style={{ color: 'var(--secondary)', fontSize: '0.85rem', fontWeight: 600 }}>Users</Link>
                                </div>
                            )}
                            <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <LayoutDashboard size={18} /> Dashboard
                            </Link>
                            <Link to="/book" className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>
                                Book Now
                            </Link>
                            <button onClick={handleLogout} className="btn btn-ghost" style={{ padding: '8px' }} title="Logout">
                                <LogOut size={20} />
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-ghost" style={{ fontSize: '0.9rem' }}>
                                <LogIn size={18} /> Log In
                            </Link>
                            <Link to="/signup" className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }}>
                                <UserPlus size={18} /> Sign Up
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
