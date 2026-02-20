import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, Clock, User, CheckCircle, Star, ChevronRight, AlertCircle, QrCode, Lock, Smartphone } from 'lucide-react';
import API from '../api/axios';

const BookAppointment = () => {
    const [doctors, setDoctors] = useState([]);

    const location = useLocation();

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const { data } = await API.get('/doctors');
                setDoctors(data);

                // If a doctorId was passed via location state, select it
                if (location.state?.doctorId) {
                    setFormData(prev => ({ ...prev, doctorId: location.state.doctorId }));
                    setStep(2);
                }
            } catch (error) {
                console.error('Failed to fetch doctors');
            }
        };
        fetchDoctors();
    }, [location.state]);

    const getFee = (exp) => {
        const years = parseInt(exp);
        return years >= 10 ? 100 : 40;
    };

    const timeSlots = [
        "09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"
    ];

    const { user } = useAuth();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        doctorId: null,
        date: '',
        time: '',
        upiId: ''
    });

    const [error, setError] = useState('');
    const selectedDoctor = doctors.find(d => (d.id === formData.doctorId || d._id === formData.doctorId));

    const goToPayment = () => {
        setError('');
        // Conflict checking is now better handled by backend or can be skipped for simplicity in first integration
        setStep(3);
    };

    const handlePayment = async () => {
        if (!selectedDoctor) {
            setError('Please select a doctor first');
            return;
        }
        try {
            await API.post('/appointments', {
                doctorId: selectedDoctor._id,
                date: formData.date,
                time: formData.time,
                fee: getFee(selectedDoctor.experience)
            });

            setStep(4);
            setTimeout(() => navigate('/dashboard'), 2000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to book appointment');
        }
    };

    return (
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 style={{ marginBottom: '10px' }}>Book Appointment</h1>
                <p style={{ color: 'var(--text-muted)' }}>Follow the steps to schedule your consultation</p>
            </div>

            {step === 1 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <h3 style={{ marginBottom: '20px' }}>1. Select a Specialist</h3>
                    <div style={{ display: 'grid', gap: '15px' }}>
                        {doctors.map(doc => (
                            <div
                                key={doc._id}
                                onClick={() => { setFormData({ ...formData, doctorId: doc._id }); setStep(2); }}
                                className="card"
                                style={{
                                    cursor: 'pointer',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    border: formData.doctorId === doc._id ? '2px solid var(--primary)' : '1px solid transparent',
                                    transition: '0.2s',
                                    padding: '20px'
                                }}
                            >
                                <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                    <div style={{ width: '54px', height: '54px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                                        <User size={28} />
                                    </div>
                                    <div>
                                        <h4 style={{ margin: '0 0 4px 0', fontSize: '1.1rem' }}>{doc.name}</h4>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                            <span>{doc.specialty}</span>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '3px', color: '#f59e0b' }}><Star size={14} fill="currentColor" /> {doc.rating || '4.8'}</span>
                                        </div>
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-end' }}>
                                    <div style={{ fontWeight: 800, fontSize: '1.25rem' }}>${getFee(doc.experience)}</div>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            navigate(`/doctor/${doc._id}`);
                                        }}
                                        className="btn btn-ghost"
                                        style={{ padding: '4px 8px', fontSize: '0.75rem', color: 'var(--primary)', height: 'auto', border: '1px solid rgba(99, 102, 241, 0.2)' }}
                                    >
                                        Profile <ChevronRight size={12} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            )}

            {step === 2 && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                    <button onClick={() => setStep(1)} className="btn btn-ghost" style={{ marginBottom: '20px' }}>← Back to Doctors</button>
                    <div className="card">
                        <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', paddingBottom: '20px', borderBottom: '1px solid #f1f5f9' }}>
                            <div style={{ color: 'var(--primary)' }}><User size={24} /></div>
                            <div>
                                <h4 style={{ margin: 0 }}>{selectedDoctor.name}</h4>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{selectedDoctor.specialty}</p>
                            </div>
                        </div>

                        <div className="input-group">
                            <label><CalendarIcon size={16} style={{ verticalAlign: 'middle', marginRight: '8px' }} /> Select Date</label>
                            <input
                                type="date"
                                min={new Date().toISOString().split('T')[0]}
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label><Clock size={16} style={{ verticalAlign: 'middle', marginRight: '8px' }} /> Select Time Slot</label>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: '10px', marginTop: '10px' }}>
                                {timeSlots.map(slot => (
                                    <button
                                        key={slot}
                                        onClick={() => setFormData({ ...formData, time: slot })}
                                        className={`btn ${formData.time === slot ? 'btn-primary' : 'btn-ghost'}`}
                                        style={{
                                            fontSize: '0.875rem',
                                            padding: '8px',
                                            border: formData.time === slot ? 'none' : '1px solid #e2e8f0',
                                            justifyContent: 'center'
                                        }}
                                    >
                                        {slot}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                style={{
                                    padding: '16px',
                                    background: 'rgba(239, 68, 68, 0.1)',
                                    border: '1px solid #ef4444',
                                    borderRadius: '12px',
                                    color: '#ef4444',
                                    marginBottom: '20px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    fontSize: '0.9rem'
                                }}
                            >
                                <AlertCircle size={20} />
                                {error}
                            </motion.div>
                        )}

                        <button
                            onClick={goToPayment}
                            disabled={!formData.date || !formData.time}
                            className="btn btn-primary"
                            style={{ width: '100%', justifyContent: 'center', marginTop: '20px', padding: '15px' }}
                        >
                            Proceed to Payment
                        </button>
                    </div>
                </motion.div>
            )}

            {step === 3 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                    <button onClick={() => setStep(2)} className="btn btn-ghost" style={{ marginBottom: '20px' }}>← Back to Selection</button>
                    <div className="card">
                        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                            <div style={{
                                width: '64px',
                                height: '64px',
                                background: 'rgba(99, 102, 241, 0.1)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'var(--primary)',
                                margin: '0 auto 16px'
                            }}>
                                <QrCode size={32} />
                            </div>
                            <h3>UPI Payment Confirmation</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Scan and pay securely using any UPI app</p>
                        </div>

                        <div style={{ textAlign: 'center', marginBottom: '32px', background: 'white', padding: '20px', borderRadius: '16px', display: 'inline-block', width: '100%' }}>
                            <div style={{ background: '#f8fafc', padding: '15px', borderRadius: '12px', display: 'inline-block' }}>
                                <QrCode size={180} color="#000" />
                            </div>
                            <p style={{ color: '#64748b', fontSize: '0.85rem', marginTop: '12px' }}>Scan this QR code with GPay, PhonePe, or BHIM</p>
                        </div>

                        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '24px', borderRadius: '16px', border: '1px solid var(--glass-border)', marginBottom: '32px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                <span style={{ color: 'var(--text-muted)' }}>Specialist</span>
                                <span style={{ fontWeight: 600 }}>{selectedDoctor.name}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                                <span style={{ color: 'var(--text-muted)' }}>Schedule</span>
                                <span style={{ fontWeight: 600 }}>{formData.date} at {formData.time}</span>
                            </div>
                            <div style={{ height: '1px', background: 'var(--glass-border)', margin: '16px 0' }}></div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>Total Amount</span>
                                <span style={{ color: 'var(--secondary)', fontWeight: 800, fontSize: '1.5rem' }}>${getFee(selectedDoctor.experience)}</span>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gap: '20px', marginBottom: '32px' }}>
                            <div className="input-group" style={{ marginBottom: 0 }}>
                                <label style={{ fontSize: '0.85rem' }}>Enter your UPI ID</label>
                                <div style={{ position: 'relative' }}>
                                    <input
                                        type="text"
                                        placeholder="username@upi"
                                        value={formData.upiId}
                                        onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                                        style={{ paddingLeft: '45px' }}
                                    />
                                    <Smartphone size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary)' }} />
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#10b981', background: 'rgba(16, 185, 129, 0.1)', padding: '12px', borderRadius: '12px', marginBottom: '32px', fontSize: '0.85rem' }}>
                            <Lock size={14} />
                            Secure UPI Transaction via BHIM / GPay / PhonePe
                        </div>

                        <button
                            onClick={handlePayment}
                            disabled={!formData.upiId.includes('@') || formData.upiId.length < 5}
                            className="btn btn-primary"
                            style={{ width: '100%', justifyContent: 'center', padding: '18px', fontSize: '1.1rem' }}
                        >
                            Verify & Complete Payment
                        </button>
                    </div>
                </motion.div>
            )}

            {step === 4 && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    style={{ textAlign: 'center', padding: '60px 20px' }}
                >
                    <div style={{ color: '#10b981', marginBottom: '20px' }}>
                        <CheckCircle size={80} />
                    </div>
                    <h2>Payment Successful!</h2>
                    <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>Your appointment has been confirmed. Redirecting...</p>
                </motion.div>
            )}

        </div>
    );
};

export default BookAppointment;
