import React from 'react';
import Navbar from './Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
    const location = useLocation();

    return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            {/* Background Blobs */}
            <div className="bg-blobs">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
                <div className="blob blob-3"></div>
            </div>

            <Navbar />

            <AnimatePresence mode="wait">
                <motion.main
                    key={location.pathname}
                    initial={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, scale: 1.02, filter: 'blur(10px)' }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="container"
                    style={{ flex: 1, padding: '40px 24px 80px 24px', zIndex: 1 }}
                >
                    {children}
                </motion.main>
            </AnimatePresence>

            <footer style={{
                padding: '60px 24px',
                textAlign: 'center',
                color: 'var(--text-muted)',
                background: 'rgba(15, 23, 42, 0.5)',
                borderTop: '1px solid var(--glass-border)',
                marginTop: 'auto'
            }}>
                <div className="container" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '40px',
                    textAlign: 'left'
                }}>
                    <div>
                        <p style={{ fontWeight: 800, color: 'var(--text)', fontSize: '1.5rem', marginBottom: '15px' }}>Doc Point</p>
                        <p style={{ fontSize: '0.9rem', maxWidth: '300px' }}>
                            Providing world-class medical connectivity through advanced intelligence and secure healthcare systems.
                        </p>
                    </div>
                    <div>
                        <h4 style={{ color: 'var(--text)', marginBottom: '20px' }}>Quick Links</h4>
                        <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.9rem' }}>
                            <li style={{ marginBottom: '10px' }}><a href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</a></li>
                            <li style={{ marginBottom: '10px' }}><a href="/about" style={{ color: 'inherit', textDecoration: 'none' }}>About Us</a></li>
                            <li style={{ marginBottom: '10px' }}><a href="/book" style={{ color: 'inherit', textDecoration: 'none' }}>Book Appointment</a></li>
                            <li style={{ marginBottom: '10px' }}><a href="/privacy" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 style={{ color: 'var(--text)', marginBottom: '20px' }}>Contact Us</h4>
                        <ul style={{ listStyle: 'none', padding: 0, fontSize: '0.9rem' }}>
                            <li style={{ marginBottom: '10px' }}>Email: rahulshekhawat12369@gmail.com</li>
                            <li style={{ marginBottom: '10px' }}>Phone: +91 9812652192</li>
                            <li style={{ marginBottom: '10px' }}>Location: Silicon Valley, CA</li>
                        </ul>
                    </div>
                </div>
                <div className="container" style={{ borderTop: '1px solid var(--glass-border)', marginTop: '40px', paddingTop: '20px' }}>
                    <p>&copy; 2026 Doc Point Intelligence Systems. All rights reserved.</p>
                </div>

            </footer>
        </div>
    );
};

export default Layout;
