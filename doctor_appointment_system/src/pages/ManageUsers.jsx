import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Trash2, Search, Mail, Shield, User as UserIcon, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';

const ManageUsers = () => {
    const { user: currentUser } = useAuth();
    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const { data } = await API.get('/users');
            setUsers(data);
        } catch (error) {
            console.error('Failed to fetch users');
        }
    };

    const handleDelete = async (id) => {
        const protectedEmails = ['admin@example.com'];
        const userToDelete = users.find(u => u._id === id);

        if (protectedEmails.includes(userToDelete?.email) || id === currentUser._id) {
            alert("This primary account cannot be deleted for safety reasons.");
            return;
        }

        if (window.confirm("Are you sure you want to delete this user? This action is permanent.")) {
            try {
                await API.delete(`/users/${id}`);
                setUsers(users.filter(u => u._id !== id));
            } catch (error) {
                console.error('Failed to delete user');
            }
        }
    };

    const filteredUsers = users.filter(u =>
        u.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', gap: '20px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '16px',
                        background: 'rgba(236, 72, 153, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--secondary)'
                    }}>
                        <Users size={32} />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '4px', fontWeight: 900 }}>User Registry</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Managing {users.length} registered accounts</p>
                    </div>
                </div>

                <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
                    <Search style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', opacity: 0.5 }} size={20} />
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        className="input-group"
                        style={{ paddingLeft: '48px', marginBottom: 0, width: '100%', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '14px' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ padding: '24px', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Shield size={20} color="var(--primary)" />
                    <h3 style={{ margin: 0 }}>Active User Directory</h3>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ background: 'rgba(255,255,255,0.02)', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                <th style={{ padding: '16px 24px' }}>USER PROFILE</th>
                                <th style={{ padding: '16px 24px' }}>ACCESS LEVEL</th>
                                <th style={{ padding: '16px 24px' }}>USER ID</th>
                                <th style={{ padding: '16px 24px' }}>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.length > 0 ? (
                                filteredUsers.map((u, i) => (
                                    <motion.tr
                                        key={u._id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        style={{ borderTop: '1px solid var(--glass-border)' }}
                                    >
                                        <td style={{ padding: '20px 24px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                    <UserIcon size={20} color="var(--text-muted)" />
                                                </div>
                                                <div>
                                                    <div style={{ fontWeight: 600 }}>{u.name}</div>
                                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                        <Mail size={12} /> {u.email}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ padding: '20px 24px' }}>
                                            <span className="badge" style={{
                                                background: u.role === 'admin' ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255,255,255,0.05)',
                                                color: u.role === 'admin' ? 'var(--primary)' : 'var(--text-muted)',
                                                fontSize: '0.7rem',
                                                textTransform: 'uppercase',
                                                letterSpacing: '0.5px'
                                            }}>
                                                {u.role}
                                            </span>
                                        </td>
                                        <td style={{ padding: '20px 24px', fontFamily: 'monospace', color: 'var(--accent)', fontSize: '0.85rem' }}>#{String(u._id).slice(-6)}</td>
                                        <td style={{ padding: '20px 24px' }}>
                                            <button
                                                onClick={() => handleDelete(u._id)}
                                                className="btn btn-ghost"
                                                disabled={u.email === 'admin@docpoint.com' || u._id === currentUser._id}
                                                style={{
                                                    color: '#ef4444',
                                                    borderColor: 'rgba(239, 68, 68, 0.2)',
                                                    padding: '8px',
                                                    opacity: (u.email === 'admin@docpoint.com' || u._id === currentUser._id) ? 0.3 : 1
                                                }}
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </motion.tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" style={{ padding: '60px 24px', textAlign: 'center' }}>
                                        <div style={{ color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                                            <AlertCircle size={32} />
                                            <p>No registered users found in the system registry.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ManageUsers;
