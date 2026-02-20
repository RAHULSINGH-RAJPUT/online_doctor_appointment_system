import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, GraduationCap, Clock, Award, MapPin, Hospital, CheckCircle2, Users, CreditCard, ShieldCheck } from 'lucide-react';

const DoctorProfileModal = ({ doctor, onClose, onBook }) => {
    if (!doctor) return null;

    const getRefinedFee = (exp) => {
        const years = parseInt(exp);
        if (years < 5) return 30;
        if (years < 10) return 60;
        if (years < 15) return 100;
        return 150;
    };

    const fee = getRefinedFee(doctor.experience);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'rgba(2, 6, 23, 0.85)',
                    backdropFilter: 'blur(20px)',
                    zIndex: 2000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '20px'
                }}
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 40 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 40 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    className="card"
                    style={{
                        maxWidth: '700px',
                        width: '100%',
                        position: 'relative',
                        padding: '0',
                        maxHeight: '90vh',
                        overflow: 'hidden',
                        border: '1px solid rgba(255,255,255,0.08)',
                        background: 'rgba(30, 41, 59, 0.5)',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                    }}
                    onClick={e => e.stopPropagation()}
                >
                    {/* Header Image Area */}
                    <div style={{
                        height: '180px',
                        background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            opacity: 0.2,
                            background: 'radial-gradient(circle at 20% 50%, white, transparent)'
                        }} />
                        <button
                            onClick={onClose}
                            style={{
                                position: 'absolute',
                                top: '20px',
                                right: '20px',
                                background: 'rgba(0,0,0,0.2)',
                                backdropFilter: 'blur(4px)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                color: 'white',
                                cursor: 'pointer',
                                borderRadius: '12px',
                                padding: '8px',
                                display: 'flex',
                                zIndex: 10
                            }}
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Avatar Card Overlay */}
                    <div style={{ padding: '0 40px', marginTop: '-60px', position: 'relative', zIndex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '24px', flexWrap: 'wrap' }}>
                            <div style={{
                                width: '120px',
                                height: '120px',
                                borderRadius: '32px',
                                background: '#1e293b',
                                border: '4px solid #1e293b',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                                position: 'relative'
                            }}>
                                <div style={{
                                    width: '100%',
                                    height: '100%',
                                    borderRadius: '28px',
                                    background: 'linear-gradient(to bottom, #334155, #0f172a)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'rgba(255,255,255,0.2)'
                                }}>
                                    <Star size={60} fill="currentColor" />
                                </div>
                                <div style={{
                                    position: 'absolute',
                                    bottom: '-5px',
                                    right: '-5px',
                                    background: '#10b981',
                                    color: 'white',
                                    borderRadius: '50%',
                                    padding: '4px',
                                    border: '3px solid #1e293b',
                                    display: 'flex'
                                }}>
                                    <CheckCircle2 size={16} />
                                </div>
                            </div>

                            <div style={{ flex: 1, paddingBottom: '10px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                    <h2 style={{ fontSize: '2.5rem', fontWeight: 900, letterSpacing: '-1px' }}>{doctor.name}</h2>
                                </div>
                                <p style={{ fontSize: '1.25rem', color: 'var(--primary)', fontWeight: 700 }}>{doctor.specialty}</p>
                            </div>
                        </div>

                        {/* Stats Row */}
                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(3, 1fr)',
                                gap: '16px',
                                marginTop: '32px',
                                marginBottom: '32px'
                            }}
                        >
                            {[
                                { icon: Star, label: 'Rating', value: doctor.rating, color: '#f59e0b' },
                                { icon: Clock, label: 'Exp', value: doctor.experience, color: '#6366f1' },
                                { icon: Users, label: 'Patients', value: '500+', color: '#ec4899' }
                            ].map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    variants={itemVariants}
                                    style={{
                                        background: 'rgba(255,255,255,0.03)',
                                        border: '1px solid rgba(255,255,255,0.05)',
                                        borderRadius: '20px',
                                        padding: '16px',
                                        textAlign: 'center'
                                    }}
                                >
                                    <stat.icon size={20} color={stat.color} style={{ marginBottom: '8px' }} />
                                    <div style={{ fontWeight: 800, fontSize: '1.1rem' }}>{stat.value}</div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>{stat.label}</div>
                                </motion.div>
                            ))}
                        </motion.div>

                        {/* Content Body */}
                        <div style={{ height: 'calc(90vh - 450px)', overflowY: 'auto', paddingRight: '10px', paddingBottom: '40px' }} className="custom-scrollbar">
                            <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '32px', marginBottom: '40px' }}>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text)', marginBottom: '12px' }}>
                                        <Award size={18} color="var(--accent)" />
                                        <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Background</h4>
                                    </div>
                                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '1rem' }}>{doctor.bio}</p>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '20px', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--primary)', marginBottom: '12px' }}>
                                            <Hospital size={18} />
                                            <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase' }}>Practice</span>
                                        </div>
                                        <div style={{ fontWeight: 700, marginBottom: '4px' }}>{doctor.hospital}</div>
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <MapPin size={12} /> {doctor.location}
                                        </div>
                                    </div>
                                    <div style={{ background: 'rgba(99, 102, 241, 0.05)', padding: '20px', borderRadius: '24px', border: '1px solid rgba(99, 102, 241, 0.1)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--primary)', marginBottom: '12px' }}>
                                            <GraduationCap size={18} />
                                            <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase' }}>Education</span>
                                        </div>
                                        <div style={{ fontSize: '0.9rem', lineHeight: 1.4 }}>{doctor.education}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Sticky-like CTA */}
                            <div style={{
                                position: 'sticky',
                                bottom: '0',
                                background: 'rgba(30, 41, 59, 0.7)',
                                backdropFilter: 'blur(12px)',
                                padding: '24px',
                                borderRadius: '28px',
                                border: '1px solid rgba(255,255,255,0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '24px',
                                boxShadow: '0 -10px 30px rgba(0,0,0,0.2)'
                            }}>
                                <div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '2px' }}>Consultation Fee</div>
                                    <div style={{ fontSize: '2rem', fontWeight: 900, color: 'white' }}>${fee} <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-muted)' }}>/ Session</span></div>
                                </div>
                                <button
                                    onClick={() => onBook(doctor._id)}
                                    className="btn btn-primary"
                                    style={{
                                        flex: 1,
                                        justifyContent: 'center',
                                        padding: '18px',
                                        fontSize: '1.2rem',
                                        borderRadius: '20px',
                                        background: 'linear-gradient(135deg, var(--primary), var(--accent))'
                                    }}
                                >
                                    <CreditCard size={20} /> Schedule Now
                                </button>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '20px', opacity: 0.6 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem' }}>
                                    <ShieldCheck size={14} color="#10b981" /> Secure Platform
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem' }}>
                                    <ShieldCheck size={14} color="#10b981" /> Expert Consultation
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default DoctorProfileModal;

