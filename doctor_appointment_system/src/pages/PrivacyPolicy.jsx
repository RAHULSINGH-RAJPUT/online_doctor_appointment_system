import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, FileText } from 'lucide-react';

const PrivacyPolicy = () => {
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 0' }}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <div style={{
                        width: '64px',
                        height: '64px',
                        borderRadius: '20px',
                        background: 'rgba(99, 102, 241, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--primary)',
                        margin: '0 auto 24px'
                    }}>
                        <Shield size={32} />
                    </div>
                    <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '16px' }}>Privacy Policy</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Last updated: February 18, 2026</p>
                </div>

                <div className="card" style={{ padding: '40px', lineHeight: '1.8' }}>
                    <section style={{ marginBottom: '40px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                            <Lock size={24} color="var(--primary)" />
                            <h2 style={{ margin: 0 }}>Data Collection</h2>
                        </div>
                        <p>At Doc Point, we collect minimal personal information required to facilitate medical appointments. This includes:
                            <ul>
                                <li>Basic profile information (name, email)</li>
                                <li>Appointment preferences and histories</li>
                                <li>Healthcare provider selections</li>
                            </ul>
                        </p>
                    </section>

                    <section style={{ marginBottom: '40px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                            <Eye size={24} color="var(--secondary)" />
                            <h2 style={{ margin: 0 }}>How We Use Data</h2>
                        </div>
                        <p>Your data is used strictly for technical operations of the booking system. We do not sell, trade, or share your medical preferences with third-party advertisers. All data is processed using state-of-the-art encryption standards.</p>
                    </section>

                    <section style={{ marginBottom: '40px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                            <FileText size={24} color="var(--accent)" />
                            <h2 style={{ margin: 0 }}>Patient Consent</h2>
                        </div>
                        <p>By using the Doc Point platform, you consent to the processing of your information as described in this policy. You have the right to request data deletion through your account settings or by contacting our support team.</p>
                    </section>

                    <div style={{
                        marginTop: '60px',
                        paddingTop: '30px',
                        borderTop: '1px solid var(--glass-border)',
                        textAlign: 'center',
                        color: 'var(--text-muted)',
                        fontSize: '0.9rem'
                    }}>
                        Questions about our policy? Email us at <span style={{ color: 'var(--primary)' }}>rahulshekhawat12369@gmail.com</span>
                    </div>

                </div>
            </motion.div>
        </div>
    );
};

export default PrivacyPolicy;
