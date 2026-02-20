import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Users, Calendar, Trash2, Shield, Search, TrendingUp, AlertCircle } from 'lucide-react';
import API from '../api/axios';

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';
import { Line, Doughnut, Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const AdminDashboard = () => {
    const { user } = useAuth();
    const [allAppointments, setAllAppointments] = useState([]);
    const [stats, setStats] = useState([]);
    const [analytics, setAnalytics] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                const [apptRes, statsRes] = await Promise.all([
                    API.get('/appointments'),
                    API.get('/users/stats')
                ]);

                setAllAppointments(apptRes.data);
                const s = statsRes.data;
                setAnalytics(s);

                setStats([
                    { label: 'Total Bookings', value: s.appointments, icon: <Calendar color="var(--primary)" />, trend: 'Synchronized' },
                    { label: 'Registered Specialists', value: s.doctors, icon: <Shield color="var(--secondary)" />, trend: 'Active' },
                    { label: 'Platform Users', value: s.users, icon: <Users color="var(--accent)" />, trend: 'Patient Base' },
                    { label: 'Total Revenue', value: `$${s.revenue}`, icon: <TrendingUp color="var(--primary)" />, trend: 'Net Growth' },
                ]);
            } catch (error) {
                console.error('Failed to fetch admin data');
                setError('Failed to load dashboard data. Please check your connection.');
            }
        };
        fetchAdminData();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this appointment?")) {
            try {
                await API.put(`/appointments/${id}/cancel`);
                setAllAppointments(allAppointments.map(apt =>
                    apt._id === id ? { ...apt, status: 'canceled' } : apt
                ));
            } catch (error) {
                console.error('Failed to cancel appointment');
            }
        }
    };

    const filteredAppointments = allAppointments.filter(apt =>
        apt.doctor?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        apt.doctor?.specialty?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (error) {
        return (
            <div style={{ textAlign: 'center', padding: '100px 24px' }}>
                <AlertCircle size={48} color="#ef4444" style={{ marginBottom: '20px' }} />
                <h2>Oops! Connection Error</h2>
                <p style={{ color: 'var(--text-muted)' }}>{error}</p>
                <button onClick={() => window.location.reload()} className="btn btn-primary" style={{ marginTop: '20px' }}>Retry Connection</button>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', flexWrap: 'wrap', gap: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '16px',
                        background: 'rgba(99, 102, 241, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--primary)',
                        boxShadow: '0 8px 16px rgba(0,0,0,0.2)'
                    }}>
                        <Shield size={32} />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '4px', fontWeight: 900, background: 'linear-gradient(to right, #fff, var(--text-muted))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Master Control</h1>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Doc Point Intelligence Dashboard</p>
                    </div>
                </div>

                <div style={{ position: 'relative', flex: 1, maxWidth: '400px' }}>
                    <Search style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', opacity: 0.5 }} size={20} />
                    <input
                        type="text"
                        placeholder="Filter database records..."
                        className="input-group"
                        style={{ paddingLeft: '48px', marginBottom: 0, width: '100%', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '14px' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginBottom: '40px' }}>
                {stats.map((s, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="card"
                        style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '24px', position: 'relative', overflow: 'hidden' }}
                    >
                        <div style={{
                            width: '52px',
                            height: '52px',
                            borderRadius: '12px',
                            background: 'rgba(255,255,255,0.03)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '1px solid var(--glass-border)'
                        }}>
                            {s.icon}
                        </div>
                        <div>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>{s.label}</p>
                            <h2 style={{ fontSize: '1.75rem', fontWeight: 900, margin: 0 }}>{s.value}</h2>
                            <p style={{ fontSize: '0.7rem', color: 'var(--primary)', opacity: 0.8, marginTop: '4px' }}>{s.trend}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Analytics Charts */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px', marginBottom: '40px', minHeight: '400px' }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="card"
                    style={{ padding: '32px' }}
                >
                    <h3 style={{ marginBottom: '24px', fontWeight: 800 }}>Monthly Appointment Volume</h3>
                    {analytics && (
                        <div style={{ height: '300px' }}>
                            <Line
                                data={{
                                    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].slice(0, new Date().getMonth() + 1),
                                    datasets: [{
                                        label: 'Appointments',
                                        data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
                                            .slice(0, new Date().getMonth() + 1)
                                            .map((_, index) => {
                                                const monthData = analytics?.monthlyData?.find(d => d._id === (index + 1));
                                                return monthData ? monthData.count : 0;
                                            }),
                                        borderColor: '#6366f1',
                                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                                        fill: true,
                                        tension: 0.4
                                    }]
                                }}
                                options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: { legend: { display: false } },
                                    scales: {
                                        y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8', stepSize: 1, beginAtZero: true } },
                                        x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
                                    }
                                }}
                            />
                        </div>
                    )}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="card"
                    style={{ padding: '32px' }}
                >
                    <h3 style={{ marginBottom: '24px', fontWeight: 800 }}>Specialty Split</h3>
                    {analytics && (
                        <div style={{ height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Doughnut
                                data={{
                                    labels: analytics?.specialtyDistribution?.map(d => d._id) || [],
                                    datasets: [{
                                        data: analytics?.specialtyDistribution?.map(d => d.count) || [],
                                        backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#3b82f6', '#8b5cf6'],
                                        borderWidth: 0
                                    }]
                                }}
                                options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', padding: 20, font: { size: 10 } } } }
                                }}
                            />
                        </div>
                    )}
                </motion.div>
            </div>
            <div style={{ padding: '24px', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <TrendingUp size={20} color="var(--primary)" />
                <h3 style={{ margin: 0 }}>Recent Appointments</h3>
            </div>
            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ background: 'rgba(255,255,255,0.02)', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                            <th style={{ padding: '16px 24px' }}>DOC/SPECIALTY</th>
                            <th style={{ padding: '16px 24px' }}>DATE/TIME</th>
                            <th style={{ padding: '16px 24px' }}>USER ID</th>
                            <th style={{ padding: '16px 24px' }}>FEE</th>
                            <th style={{ padding: '16px 24px' }}>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredAppointments.length > 0 ? (
                            filteredAppointments.map((apt) => (
                                <tr key={apt._id} style={{ borderTop: '1px solid var(--glass-border)', opacity: apt.status === 'canceled' ? 0.5 : 1 }}>
                                    <td style={{ padding: '20px 24px' }}>
                                        <div style={{ fontWeight: 600 }}>{apt.doctor?.name || 'Unknown Specialist'}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{apt.doctor?.specialty || 'General Service'}</div>
                                    </td>
                                    <td style={{ padding: '20px 24px' }}>
                                        <div>{apt.date}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{apt.time}</div>
                                    </td>
                                    <td style={{ padding: '20px 24px', fontFamily: 'monospace', color: 'var(--accent)' }}>#{apt.user?._id?.toString().slice(-4) || 'N/A'}</td>
                                    <td style={{ padding: '20px 24px', fontWeight: 700, color: 'var(--secondary)' }}>${apt.fee || 0}</td>
                                    <td style={{ padding: '20px 24px' }}>
                                        {apt.status !== 'canceled' ? (
                                            <button
                                                onClick={() => handleDelete(apt._id)}
                                                className="btn btn-ghost"
                                                style={{ color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.2)', padding: '6px' }}
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        ) : (
                                            <span style={{ color: '#ef4444', fontSize: '0.8rem' }}>Canceled</span>
                                        )}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" style={{ padding: '60px 24px', textAlign: 'center' }}>
                                    <div style={{ color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
                                        <AlertCircle size={32} />
                                        <p>No appointments match your search criteria.</p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminDashboard;
