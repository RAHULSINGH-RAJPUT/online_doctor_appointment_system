import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Users, Mail, Phone, Code, Database, CheckCircle2 } from 'lucide-react';

const About = () => {
    const team = [
        {
            name: "Mukesh Kumar",
            role: "Lead Full Stack Developer",
            desc: "Expert in building scalable frontend architectures and robust backend systems. Mukesh led the overall system design and integration.",
            email: "mukeshhumar3035@gmail.com",
            phone: "9812652192",
            icon: <Code size={32} />,
            color: "var(--primary)"
        },
        {
            name: "Sourabh",
            role: "Database & Testing Expert",
            desc: "Specializes in secure database schema design and comprehensive system validation. Sourabh ensured data integrity and security protocols.",
            email: "sourbhsiwach625@gmail.com",
            phone: "7988627494",
            icon: <Database size={32} />,
            color: "var(--secondary)"
        }
    ];

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 0' }}>
            {/* Header section */}
            <section style={{ textAlign: 'center', marginBottom: '80px' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1 style={{ fontSize: '3.5rem', fontWeight: 900, marginBottom: '24px' }}>
                        About <span style={{ color: 'var(--primary)' }}>Doc Point</span>
                    </h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto', lineHeight: 1.8 }}>
                        Doc Point is a state-of-the-art intelligence system designed to revolutionize medical connectivity.
                        Our mission is to bridge the gap between world-class specialists and patients through secure,
                        efficient, and intelligent digital solutions.
                    </p>
                </motion.div>
            </section>

            {/* Vision & Mission */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', marginBottom: '100px' }}>
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="card"
                    style={{ padding: '40px' }}
                >
                    <div style={{ color: 'var(--primary)', marginBottom: '20px' }}><Target size={40} /></div>
                    <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '16px' }}>Our Vision</h3>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                        To become the global standard for medical scheduling and patient-doctor interactions,
                        leveraging AI and secure cloud technologies to ensure health services are accessible to everyone, everywhere.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="card"
                    style={{ padding: '40px' }}
                >
                    <div style={{ color: 'var(--secondary)', marginBottom: '20px' }}><Shield size={40} /></div>
                    <h3 style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '16px' }}>Our Values</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {['Security & Privacy', 'Clinical Excellence', 'Patient Empowerment', 'Innovation First'].map((val, i) => (
                            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', color: 'var(--text-muted)' }}>
                                <CheckCircle2 size={18} color="var(--primary)" /> {val}
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </div>

            {/* Team Credits Section */}
            <section>
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>Project <span style={{ color: 'var(--primary)' }}>Team</span></h2>
                    <p style={{ color: 'var(--text-muted)' }}>The brilliant minds behind Doc Point Intelligence Systems</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
                    {team.map((member, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="card"
                            style={{ padding: '40px', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}
                        >
                            <div style={{ display: 'flex', gap: '24px', alignItems: 'flex-start' }}>
                                <div style={{
                                    width: '70px',
                                    height: '70px',
                                    borderRadius: '20px',
                                    background: 'rgba(255,255,255,0.03)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: member.color,
                                    border: `1px solid ${member.color}33`,
                                    flexShrink: 0
                                }}>
                                    {member.icon}
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.6rem', fontWeight: 900, marginBottom: '4px' }}>{member.name}</h3>
                                    <p style={{ color: member.color, fontWeight: 700, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>{member.role}</p>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '24px' }}>{member.desc}</p>

                                    <div style={{ display: 'grid', gap: '12px' }}>
                                        <a href={`mailto:${member.email}`} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'inherit', textDecoration: 'none', fontSize: '0.9rem' }}>
                                            <Mail size={16} color="var(--primary)" /> {member.email}
                                        </a>
                                        <a href={`tel:${member.phone}`} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'inherit', textDecoration: 'none', fontSize: '0.9rem' }}>
                                            <Phone size={16} color="var(--primary)" /> +91 {member.phone}
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default About;
