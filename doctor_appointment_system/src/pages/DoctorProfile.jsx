import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Star, GraduationCap, Clock, Award, MapPin, Hospital,
    CheckCircle2, Users, CreditCard, ShieldCheck, ArrowLeft,
    Calendar, MessageSquare, Info, ChevronRight, Activity, Heart
} from 'lucide-react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

const DoctorProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [doctor, setDoctor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const [reviews, setReviews] = useState([]);

    useEffect(() => {
        window.scrollTo(0, 0);
        const fetchDoctorAndReviews = async () => {
            try {
                const docRes = await API.get(`/doctors/${id}`);
                setDoctor(docRes.data);

                const reviewRes = await API.get(`/reviews/doctor/${id}`);
                setReviews(reviewRes.data);

                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch doctor details');
                setLoading(false);
            }
        };
        fetchDoctorAndReviews();
    }, [id]);

    if (loading) return (
        <div style={{ height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                <Activity size={40} color="var(--primary)" />
            </motion.div>
        </div>
    );

    if (!doctor) return (
        <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '24px' }}>Doctor Not Found</h2>
            <button onClick={() => navigate('/')} className="btn btn-primary">Back to Home</button>
        </div>
    );

    const fee = (exp) => {
        const years = parseInt(exp);
        if (years < 5) return 30;
        if (years < 10) return 60;
        if (years < 15) return 100;
        return 150;
    };

    const handleBook = () => {
        if (!user) {
            navigate('/login');
        } else {
            navigate('/book', { state: { doctorId: doctor._id } });
        }
    };

    const tabStyles = (tab) => ({
        padding: '16px 32px',
        fontSize: '1rem',
        fontWeight: 700,
        cursor: 'pointer',
        color: activeTab === tab ? 'white' : 'var(--text-muted)',
        borderBottom: activeTab === tab ? '3px solid var(--primary)' : '3px solid transparent',
        transition: 'all 0.3s ease',
        background: 'none',
        borderLeft: 'none',
        borderTop: 'none',
        borderRight: 'none'
    });

    return (
        <div style={{ padding: '40px 0 100px' }}>
            <motion.button
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                onClick={() => navigate(-1)}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    marginBottom: '40px',
                    fontSize: '1rem',
                    fontWeight: 600
                }}
            >
                <ArrowLeft size={18} /> Back to Search
            </motion.button>

            <div className="profile-grid">
                {/* Main Content Area */}
                <div>
                    {/* Premium Header Card */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className="card"
                        style={{ padding: '0', overflow: 'hidden', marginBottom: '40px' }}
                    >
                        <div style={{ height: '240px', background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)', position: 'relative' }}>
                            <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'radial-gradient(circle at 20% 50%, white, transparent)' }} />
                        </div>
                        <div style={{ padding: '0 40px 40px', marginTop: '-80px', position: 'relative' }}>
                            <div style={{ display: 'flex', gap: '32px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                                <div style={{
                                    width: '180px',
                                    height: '180px',
                                    borderRadius: '40px',
                                    background: '#1e293b',
                                    border: '6px solid #1e293b',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                                    position: 'relative'
                                }}>
                                    <div style={{
                                        width: '100%',
                                        height: '100%',
                                        borderRadius: '34px',
                                        background: 'linear-gradient(to bottom, #334155, #0f172a)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'rgba(255,255,255,0.2)'
                                    }}>
                                        <Users size={80} />
                                    </div>
                                    <div style={{
                                        position: 'absolute',
                                        bottom: '5px',
                                        right: '5px',
                                        background: '#10b981',
                                        color: 'white',
                                        borderRadius: '50%',
                                        padding: '6px',
                                        border: '4px solid #1e293b'
                                    }}>
                                        <CheckCircle2 size={20} />
                                    </div>
                                </div>
                                <div style={{ flex: 1, paddingBottom: '20px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                                        <h1 style={{ fontSize: '3.5rem', fontWeight: 900, margin: 0, letterSpacing: '-2px' }}>{doctor.name}</h1>
                                        <div className="badge badge-admin" style={{ padding: '6px 16px', fontSize: '0.85rem' }}>Verified Expert</div>
                                    </div>
                                    <p style={{ fontSize: '1.5rem', color: 'var(--primary)', fontWeight: 700, margin: 0 }}>{doctor.specialty}</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Navigation Tabs */}
                    <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--glass-border)', marginBottom: '40px' }}>
                        <button onClick={() => setActiveTab('overview')} style={tabStyles('overview')}>Overview</button>
                        <button onClick={() => setActiveTab('experience')} style={tabStyles('experience')}>Experience</button>
                        <button onClick={() => setActiveTab('reviews')} style={tabStyles('reviews')}>Reviews & FAQ</button>
                    </div>

                    {/* Tab Content */}
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {activeTab === 'overview' && (
                            <div>
                                <h3 style={{ fontSize: '1.75rem', marginBottom: '24px', fontWeight: 800 }}>Professional Summary</h3>
                                <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '48px' }}>{doctor.bio}</p>

                                <h3 style={{ fontSize: '1.75rem', marginBottom: '24px', fontWeight: 800 }}>Core Competencies</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                                    {[
                                        { icon: Heart, text: 'Preventive Care', color: '#ec4899' },
                                        { icon: ShieldCheck, text: 'Advanced Diagnostics', color: '#10b981' },
                                        { icon: Activity, text: 'Clinical Excellence', color: '#6366f1' },
                                        { icon: Clock, text: 'Patient Tracking', color: '#f59e0b' }
                                    ].map((skill, i) => (
                                        <div key={i} style={{ background: 'rgba(255,255,255,0.03)', padding: '24px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '16px' }}>
                                            <div style={{ padding: '12px', background: `${skill.color}15`, color: skill.color, borderRadius: '16px' }}>
                                                <skill.icon size={24} />
                                            </div>
                                            <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>{skill.text}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'experience' && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                                <div className="card" style={{ background: 'rgba(255,255,255,0.02)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                                        <GraduationCap size={32} color="var(--primary)" />
                                        <h3 style={{ margin: 0, fontWeight: 800 }}>Educational Background</h3>
                                    </div>
                                    <p style={{ fontSize: '1.25rem', color: 'var(--text)', lineHeight: 1.6 }}>{doctor.education}</p>
                                </div>
                                <div className="card" style={{ background: 'rgba(255,255,255,0.02)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                                        <Award size={32} color="var(--accent)" />
                                        <h3 style={{ margin: 0, fontWeight: 800 }}>Awards & Honors</h3>
                                    </div>
                                    <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>Recipient of the Excellence in {doctor.specialty} Award, representing top-tier quality in clinical practice.</p>
                                </div>
                            </div>
                        )}

                        {activeTab === 'reviews' && (
                            <div className="tab-content" style={{ marginTop: '20px' }}>
                                <h3 style={{ fontSize: '1.75rem', marginBottom: '32px', fontWeight: 800 }}>Patient Feedback</h3>
                                {reviews.length > 0 ? (
                                    <div style={{ display: 'grid', gap: '24px' }}>
                                        {reviews.map((r, i) => (
                                            <motion.div
                                                key={r._id}
                                                initial={{ opacity: 0, y: 15 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: i * 0.1 }}
                                                className="card"
                                                style={{ padding: '32px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)' }}
                                            >
                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--primary-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                                            <Users size={24} color="var(--primary)" />
                                                        </div>
                                                        <div>
                                                            <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>{r.user?.name}</div>
                                                            <div style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 700 }}>Verified Consultation</div>
                                                        </div>
                                                    </div>
                                                    <div style={{ display: 'flex', gap: '4px', color: '#f59e0b' }}>
                                                        {[...Array(5)].map((_, j) => <Star key={j} size={16} fill={j < r.rating ? "currentColor" : "none"} />)}
                                                    </div>
                                                </div>
                                                <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '1.05rem', fontStyle: 'italic' }}>&quot;{r.comment}&quot;</p>
                                            </motion.div>
                                        ))}
                                    </div>
                                ) : (
                                    <div style={{ textAlign: 'center', padding: '60px 0', background: 'rgba(255,255,255,0.01)', borderRadius: '24px', border: '2px dashed var(--glass-border)' }}>
                                        <MessageSquare size={48} color="var(--text-muted)" style={{ opacity: 0.2, marginBottom: '24px' }} />
                                        <h3 style={{ color: 'var(--text-muted)' }}>No reviews yet</h3>
                                        <p style={{ color: 'var(--text-muted)' }}>Be the first to share your experience after your visit.</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </motion.div>
                </div>

                {/* Sidebar Sticky Panel */}
                <div style={{ position: 'sticky', top: '120px' }}>
                    <motion.div
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="card"
                        style={{ padding: '32px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(30, 41, 59, 0.8)' }}
                    >
                        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 700, marginBottom: '8px' }}>Consultation Fee</div>
                            <div style={{ fontSize: '3rem', fontWeight: 900 }}>${fee(doctor.experience)} <span style={{ fontSize: '1.1rem', color: 'var(--text-muted)', fontWeight: 500 }}>/ Session</span></div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: '16px' }}>
                                <MapPin size={20} color="var(--primary)" />
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>LOCATION</div>
                                    <div style={{ fontWeight: 600 }}>{doctor.location}</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: '16px' }}>
                                <Hospital size={20} color="var(--secondary)" />
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>PRACTICE</div>
                                    <div style={{ fontWeight: 600 }}>{doctor.hospital}</div>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={handleBook}
                            className="btn btn-primary"
                            style={{ width: '100%', padding: '20px', fontSize: '1.2rem', justifyContent: 'center', borderRadius: '20px', marginBottom: '20px' }}
                        >
                            <Calendar size={20} /> Schedule Now
                        </button>

                        <div style={{ padding: '16px', background: 'rgba(16, 185, 129, 0.05)', borderRadius: '16px', border: '1px solid rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <ShieldCheck size={18} color="#10b981" />
                            <span style={{ fontSize: '0.85rem', color: '#10b981', fontWeight: 600 }}>100% Satisfaction Guarantee</span>
                        </div>

                        <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', color: 'var(--text-muted)' }}>
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontWeight: 800, color: 'white' }}>{doctor.rating}</div>
                                    <div style={{ fontSize: '0.7rem' }}>RATING</div>
                                </div>
                                <div style={{ borderLeft: '1px solid rgba(255,255,255,0.1)' }} />
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontWeight: 800, color: 'white' }}>{doctor.experience}</div>
                                    <div style={{ fontSize: '0.7rem' }}>EXPERIENCE</div>
                                </div>
                                <div style={{ borderLeft: '1px solid rgba(255,255,255,0.1)' }} />
                                <div style={{ textAlign: 'center' }}>
                                    <div style={{ fontWeight: 800, color: 'white' }}>500+</div>
                                    <div style={{ fontSize: '0.7rem' }}>PATIENTS</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default DoctorProfile;
