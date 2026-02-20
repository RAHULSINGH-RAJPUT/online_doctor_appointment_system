import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight, Star } from 'lucide-react';
import API from '../api/axios';

import ReviewModal from '../components/ReviewModal';

const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [appointments, setAppointments] = useState([]);
    const [selectedApt, setSelectedApt] = useState(null);
    const [showReviewModal, setShowReviewModal] = useState(false);
    const [recommendations, setRecommendations] = useState([]);
    const [stats, setStats] = useState(null);

    const fetchDashboardData = async () => {
        try {
            const [apptRes, doctorRes] = await Promise.all([
                API.get('/appointments/my'),
                API.get('/doctors')
            ]);
            setAppointments(apptRes.data);

            // Simple logic: Recommend top-rated doctors user hasn't seen yet
            const seenDoctorIds = apptRes.data.map(a => a.doctor?._id);
            const filtered = doctorRes.data.filter(d => !seenDoctorIds.includes(d._id)).slice(0, 4);
            setRecommendations(filtered);
        } catch (error) {
            console.error('Failed to fetch dashboard data');
        }
    };

    useEffect(() => {
        fetchDashboardData();
    }, [user?._id]);

    const cancelAppointment = async (id) => {
        if (window.confirm('Are you sure you want to cancel this appointment?')) {
            try {
                await API.put(`/appointments/${id}/cancel`);
                fetchDashboardData();
            } catch (error) {
                console.error('Failed to cancel appointment');
            }
        }
    };

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Hello, {user.name}!</h1>
                    <p style={{ color: 'var(--text-muted)' }}>You have {appointments.length} upcoming appointments.</p>
                </div>
                <Link to="/book" className="btn btn-primary">
                    New Appointment
                </Link>
            </div>

            {/* Timeline View */}
            <div style={{ position: 'relative', paddingLeft: '40px' }}>
                <div style={{
                    position: 'absolute',
                    left: '19px',
                    top: '0',
                    bottom: '0',
                    width: '2px',
                    background: 'linear-gradient(to bottom, var(--primary) 0%, var(--glass-border) 100%)'
                }} />

                {appointments.length > 0 ? (
                    appointments.map((apt, i) => (
                        <motion.div
                            key={apt._id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            style={{ position: 'relative', marginBottom: '40px' }}
                        >
                            <div style={{
                                position: 'absolute',
                                left: '-30px',
                                top: '0',
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                background: apt.status === 'canceled' ? '#ef4444' : 'var(--primary)',
                                border: '4px solid var(--bg)',
                                boxShadow: `0 0 10px ${apt.status === 'canceled' ? 'rgba(239,68,68,0.4)' : 'var(--primary-glow)'}`
                            }} />

                            <div className="card" style={{
                                opacity: apt.status === 'canceled' ? 0.6 : 1,
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '24px 32px'
                            }}>
                                <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                                    <div style={{ textAlign: 'center', minWidth: '80px' }}>
                                        <div style={{ fontSize: '1.2rem', fontWeight: 900, color: 'var(--primary)' }}>
                                            {new Date(apt.date).toLocaleDateString('en-US', { day: '2-digit' })}
                                        </div>
                                        <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-muted)' }}>
                                            {new Date(apt.date).toLocaleDateString('en-US', { month: 'short' })}
                                        </div>
                                    </div>

                                    <div style={{ width: '1px', height: '40px', background: 'var(--glass-border)' }} />

                                    <div>
                                        <h3 style={{ fontSize: '1.2rem', marginBottom: '4px', fontWeight: 700 }}>{apt.doctor?.name || 'Unknown Specialist'}</h3>
                                        <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '16px' }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> {apt.time}</span>
                                            <span style={{ color: 'var(--secondary)', fontWeight: 800 }}>${apt.fee || 30}</span>
                                            <span className="badge" style={{
                                                background: apt.status === 'canceled' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                                                color: apt.status === 'canceled' ? '#ef4444' : '#10b981'
                                            }}>{apt.status}</span>
                                        </div>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '12px' }}>
                                    {apt.status === 'scheduled' && (
                                        <button
                                            onClick={() => cancelAppointment(apt._id)}
                                            className="btn btn-ghost"
                                            style={{ color: '#ef4444', fontSize: '0.8rem', padding: '8px 16px' }}
                                        >
                                            Cancel
                                        </button>
                                    )}
                                    {/* Show Review button if scheduled (simulating completed) */}
                                    {apt.status === 'scheduled' && (
                                        <button
                                            onClick={() => { setSelectedApt(apt); setShowReviewModal(true); }}
                                            className="btn btn-primary"
                                            style={{ fontSize: '0.8rem', padding: '8px 16px' }}
                                        >
                                            Rate Visit
                                        </button>
                                    )}
                                    <button className="btn btn-ghost" style={{ padding: '8px' }}>
                                        <ChevronRight size={18} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))
                ) : (
                    <div style={{ padding: '60px 20px', textAlign: 'center', background: 'var(--glass)', borderRadius: '16px', border: '2px dashed var(--glass-border)' }}>
                        <Calendar size={48} style={{ color: 'var(--text-muted)', marginBottom: '16px' }} />
                        <h3 style={{ color: 'var(--text-muted)', marginBottom: '8px' }}>No Medical Records Found</h3>
                        <p style={{ color: '#94a3b8', marginBottom: '24px' }}>Once you book and complete an appointment, your history will appear here.</p>
                        <Link to="/book" className="btn btn-primary">Book Consultation</Link>
                    </div>
                )}
            </div>

            {showReviewModal && (
                <ReviewModal
                    appointment={selectedApt}
                    onClose={() => setShowReviewModal(false)}
                    onSuccess={fetchDashboardData}
                />
            )}

            {/* AI Recommendations */}
            {recommendations.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ marginTop: '80px' }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '32px' }}>
                        <div style={{ padding: '10px', background: 'var(--primary-glow)', color: 'var(--primary)', borderRadius: '12px', display: 'flex' }}>
                            <Star size={24} fill="currentColor" />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Recommended for You</h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>AI-driven specialists curated for your health profile</p>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
                        {recommendations.map((doc) => (
                            <div
                                key={doc._id}
                                className="card"
                                style={{
                                    padding: '24px',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    border: '1px solid var(--glass-border)'
                                }}
                                onClick={() => navigate(`/doctor/${doc._id}`)}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-5px)';
                                    e.currentTarget.style.borderColor = 'var(--primary)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.borderColor = 'var(--glass-border)';
                                }}
                            >
                                <div style={{ fontWeight: 800, fontSize: '1.1rem', marginBottom: '4px' }}>{doc.name}</div>
                                <div style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 700, marginBottom: '16px' }}>{doc.specialty}</div>
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#f59e0b', fontSize: '0.9rem', fontWeight: 700 }}>
                                        <Star size={14} fill="currentColor" /> {doc.rating}
                                    </div>
                                    <ChevronRight size={16} color="var(--text-muted)" />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            )}
        </div>
    );
};

export default Dashboard;
