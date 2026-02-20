import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
    Clock, Shield, Activity, Heart, ArrowRight, ChevronRight,
    User, Star, CheckCircle2, Globe, Zap, Award, Search, Handshake, Users
} from 'lucide-react';
import API from '../api/axios';

import { DoctorCardSkeleton } from '../components/Skeleton';

const Home = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [showSpecialists, setShowSpecialists] = React.useState(false);
    const [doctors, setDoctors] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [selectedDoc, setSelectedDoc] = React.useState(null);
    const [filter, setFilter] = React.useState({ specialty: 'All' });
    const [liveStats, setLiveStats] = React.useState(null);
    const specialistsRef = React.useRef(null);

    React.useEffect(() => {
        const fetchDoctors = async () => {
            setLoading(true);
            try {
                let url = '/doctors?';
                if (filter.specialty !== 'All') url += `specialty=${filter.specialty}`;

                const { data } = await API.get(url);
                setDoctors(data);
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch doctors');
                setLoading(false);
            }
        };
        fetchDoctors();
    }, [filter]);

    const toggleSpecialists = () => {
        setShowSpecialists(prev => !prev);
        if (!showSpecialists) {
            setTimeout(scrollToSpecialists, 100);
        }
    };

    const scrollToSpecialists = () => {
        specialistsRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleStart = () => {
        if (user) {
            navigate('/book');
        } else {
            navigate('/login');
        }
    };

    const handleBookFromProfile = (id) => {
        setSelectedDoc(null);
        if (user) {
            navigate('/book');
        } else {
            navigate('/login');
        }
    };

    const getFee = (exp) => {
        const years = parseInt(exp);
        if (years < 5) return 30;
        if (years < 10) return 60;
        if (years < 15) return 100;
        return 150;
    };

    const stats = [
        { label: "Active Patients", value: "10k+", color: "var(--primary)" },
        { label: "Expert Surgeons", value: "500+", color: "var(--secondary)" },
        { label: "Avg. Wait Time", value: "< 15m", color: "var(--accent)" },
        { label: "Success Rate", value: "99.9%", color: "#10b981" }
    ];

    const steps = [
        { icon: <Search size={32} />, title: "Discover", desc: "Find the best specialist for your specific health needs using our AI-driven search." },
        { icon: <Handshake size={32} />, title: "Connect", desc: "Schedule a secure video or in-person consultation at your convenience." },
        { icon: <CheckCircle2 size={32} />, title: "Thrive", desc: "Receive ongoing professional care and automated health tracking." }
    ];


    const features = [
        { icon: <Clock size={28} />, title: "Instant Booking", desc: "Schedule expert consultations in under 60 seconds." },
        { icon: <Shield size={28} />, title: "Privacy First", desc: "End-to-end encrypted medical records and data." },
        { icon: <Activity size={28} />, title: "Live Insights", desc: "Track your health metrics and history in real-time." },
    ];

    return (
        <div style={{ position: 'relative' }}>
            {/* Hero Section */}
            <section style={{
                padding: '80px 0',
                textAlign: 'center',
                maxWidth: '800px',
                margin: '0 auto',
                position: 'relative'
            }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '8px 16px',
                        background: 'rgba(99, 102, 241, 0.1)',
                        border: '1px solid rgba(99, 102, 241, 0.2)',
                        borderRadius: '30px',
                        color: 'var(--primary)',
                        fontSize: '0.85rem',
                        fontWeight: 700,
                        marginBottom: '32px'
                    }}
                >
                    <Heart size={14} fill="currentColor" />
                    TRUSTED BY 10,000+ PATIENTS WORLDWIDE
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{
                        fontSize: '4.5rem',
                        lineHeight: 1.1,
                        marginBottom: '32px',
                        fontWeight: 900,
                        letterSpacing: '-2px'
                    }}
                >
                    Precision <span style={{
                        background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>Healthcare</span><br />
                    At Your Fingertips.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    style={{
                        fontSize: '1.25rem',
                        color: 'var(--text-muted)',
                        marginBottom: '48px',
                        lineHeight: 1.8
                    }}
                >
                    Doc Point leverages advanced intelligence to connect you with the world&apos;s most
                    renowned medical specialists. Seamless, secure, and state-of-the-art.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}
                >
                    <button onClick={handleStart} className="btn btn-primary" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>
                        Book Appointment <ArrowRight size={20} />
                    </button>
                    <button onClick={toggleSpecialists} className="btn btn-ghost" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>
                        {showSpecialists ? 'Hide Specialists' : 'Our Specialists'}
                    </button>
                </motion.div>
            </section>

            {/* Stats Counter Section */}
            <section style={{ margin: '80px 0', padding: '60px 0', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px' }}>
                    {[
                        { label: "Active Patients", value: liveStats ? `${(liveStats.users / 1000).toFixed(1)}k+` : "10k+", color: "var(--primary)" },
                        { label: "Expert Surgeons", value: liveStats ? liveStats.doctors : "500+", color: "var(--secondary)" },
                        { label: "Consultations", value: liveStats ? liveStats.appointments : "25k+", color: "var(--accent)" },
                        { label: "Satisfaction", value: "99.9%", color: "#10b981" }
                    ].map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            style={{ textAlign: 'center' }}
                        >
                            <div style={{ fontSize: '3.5rem', fontWeight: 900, color: s.color, marginBottom: '8px' }}>{s.value}</div>
                            <div style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px' }}>{s.label}</div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Feature Cards */}
            <section style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '32px',
                margin: '80px 0'
            }}>
                {features.map((f, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.2 }}
                        className="card"
                    >
                        <div style={{
                            width: '60px',
                            height: '60px',
                            borderRadius: '16px',
                            background: 'rgba(255,255,255,0.03)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '24px',
                            color: i === 1 ? 'var(--secondary)' : 'var(--primary)'
                        }}>
                            {f.icon}
                        </div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', fontWeight: 700 }}>{f.title}</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.6 }}>{f.desc}</p>
                    </motion.div>
                ))}
            </section>

            {/* How It Works Section */}
            <section style={{ margin: '140px 0' }}>
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <h2 style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '20px' }}>The Core <span style={{ color: 'var(--primary)' }}>Protocol</span></h2>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Experience the most advanced healthcare journey ever built.</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', position: 'relative' }}>
                    <div className="horizontal-line" />
                    {steps.map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            style={{ textAlign: 'center', zIndex: 1 }}
                        >
                            <div style={{
                                width: '80px',
                                height: '80px',
                                background: 'var(--bg)',
                                border: '2px solid var(--primary)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                margin: '0 auto 30px',
                                color: 'var(--primary)',
                                boxShadow: '0 0 20px var(--primary-glow)'
                            }}>
                                {s.icon}
                            </div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '16px' }}>{s.title}</h3>
                            <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>{s.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>


            {/* Extra Dynamic Element */}
            <motion.div
                animate={{
                    y: [0, -10, 0],
                    rotate: [0, 5, 0]
                }}
                transition={{ duration: 5, infinite: true, ease: "easeInOut" }}
                className="glass"
                style={{
                    position: 'absolute',
                    top: '20px',
                    right: '-40px',
                    padding: '20px',
                    width: '200px',
                    textAlign: 'center',
                    display: 'none', // Hidden on small screens via CSS would be better
                    zIndex: 2
                }}
            >
                <div style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '1.5rem' }}>99%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Success Rate</div>
            </motion.div>

            {/* Specialists Section */}
            {showSpecialists && (
                <motion.section
                    ref={specialistsRef}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    style={{ margin: '120px 0', overflow: 'hidden' }}
                >
                    <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <h2 style={{ fontSize: '3rem', marginBottom: '16px', fontWeight: 800 }}>Our <span style={{ color: 'var(--primary)' }}>Specialists</span></h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '40px' }}>World-class medical experts at your service</p>

                        {/* Filter Bar */}
                        <div style={{
                            display: 'flex',
                            gap: '20px',
                            justifyContent: 'center',
                            flexWrap: 'wrap',
                            background: 'var(--glass)',
                            padding: '24px',
                            borderRadius: '24px',
                            border: '1px solid var(--glass-border)',
                            maxWidth: '500px',
                            margin: '0 auto 60px'
                        }}>
                            <select
                                value={filter.specialty}
                                onChange={(e) => setFilter({ specialty: e.target.value })}
                                style={{
                                    width: '100%',
                                    padding: '12px 20px',
                                    borderRadius: '12px',
                                    background: 'rgba(0,0,0,0.2)',
                                    border: '1px solid var(--glass-border)',
                                    color: 'var(--text)',
                                    outline: 'none',
                                    cursor: 'pointer',
                                    fontSize: '1rem'
                                }}
                            >
                                <option value="All">All Specialties</option>
                                <option value="Cardiology">Cardiology</option>
                                <option value="Neurology">Neurology</option>
                                <option value="Pediatrics">Pediatrics</option>
                                <option value="Orthopedics">Orthopedics</option>
                                <option value="Dermatology">Dermatology</option>
                                <option value="General Medicine">General Medicine</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
                        {loading ? (
                            [...Array(6)].map((_, i) => <DoctorCardSkeleton key={i} />)
                        ) : (
                            doctors.map((doc, i) => (
                                <motion.div
                                    key={doc._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="card"
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        padding: '32px',
                                        border: '1px solid var(--glass-border)',
                                        cursor: 'pointer',
                                        height: '100%'
                                    }}
                                    onClick={() => navigate(`/doctor/${doc._id}`)}
                                >
                                    <div style={{
                                        width: '64px',
                                        height: '64px',
                                        borderRadius: '16px',
                                        background: 'rgba(99, 102, 241, 0.1)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'var(--primary)',
                                        marginBottom: '24px',
                                        flexShrink: 0
                                    }}>
                                        <User size={32} />
                                    </div>
                                    <div style={{ flexGrow: 1, marginBottom: '24px' }}>
                                        <h3 style={{ fontSize: '1.4rem', marginBottom: '8px', fontWeight: 800 }}>{doc.name}</h3>
                                        <p style={{ color: 'var(--secondary)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '6px' }}>{doc.specialty}</p>
                                        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.4 }}>{doc.hospital}</p>
                                    </div>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '24px', borderTop: '1px solid var(--glass-border)' }}>
                                        <div style={{ fontWeight: 900, fontSize: '1.3rem' }}>${getFee(doc.experience)}</div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 700 }}>
                                            View Profile <ChevronRight size={16} />
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        )}
                    </div>
                </motion.section>
            )}


        </div>
    );
};

export default Home;
