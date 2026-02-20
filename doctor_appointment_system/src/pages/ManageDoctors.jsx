import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Plus, Trash2, Edit2, Check, X } from 'lucide-react';
import API from '../api/axios';

const ManageDoctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({ name: '', specialty: '', experience: '', bio: '', education: '', hospital: '', location: '', rating: 4.8 });
    const [showAddForm, setShowAddForm] = useState(false);
    const [newDoc, setNewDoc] = useState({ name: '', specialty: '', experience: '', bio: '', education: '', hospital: '', location: '', rating: 4.8 });

    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = async () => {
        try {
            const { data } = await API.get('/doctors');
            setDoctors(data);
        } catch (error) {
            console.error('Failed to fetch doctors');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to remove this specialist?')) {
            try {
                await API.delete(`/doctors/${id}`);
                setDoctors(doctors.filter(d => d._id !== id));
            } catch (error) {
                console.error('Failed to delete doctor');
            }
        }
    };

    const handleEdit = (doc) => {
        setEditingId(doc._id);
        setEditForm({ ...doc });
    };

    const handleUpdate = async () => {
        try {
            const { data } = await API.put(`/doctors/${editingId}`, editForm);
            setDoctors(doctors.map(d => d._id === editingId ? data : d));
            setEditingId(null);
        } catch (error) {
            console.error('Failed to update doctor');
        }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            const { data } = await API.post('/doctors', newDoc);
            setDoctors([...doctors, data]);
            setNewDoc({ name: '', specialty: '', experience: '', hospital: '', location: '', bio: '', education: '', rating: 4.8 });
            setShowAddForm(false);
        } catch (error) {
            console.error('Failed to add doctor');
        }
    };

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>Manage Specialists</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Add or modify medical staff availability</p>
                </div>
                <button
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="btn btn-primary"
                >
                    {showAddForm ? <X size={20} /> : <Plus size={20} />}
                    {showAddForm ? 'Cancel' : 'Add Specialist'}
                </button>
            </div>

            {showAddForm && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="card"
                    style={{ marginBottom: '40px', border: '1px solid var(--primary-glow)' }}
                >
                    <h3 style={{ marginBottom: '24px' }}>Add New Doctor</h3>
                    <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <div className="input-group" style={{ marginBottom: 0 }}>
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="Dr. Jane Smith"
                                value={newDoc.name}
                                onChange={(e) => setNewDoc({ ...newDoc, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="input-group" style={{ marginBottom: 0 }}>
                            <label>Specialty</label>
                            <input
                                type="text"
                                placeholder="Neurologist"
                                value={newDoc.specialty}
                                onChange={(e) => setNewDoc({ ...newDoc, specialty: e.target.value })}
                                required
                            />
                        </div>
                        <div className="input-group" style={{ marginBottom: 0 }}>
                            <label>Experience (e.g., 10 years)</label>
                            <input
                                type="text"
                                placeholder="10 years"
                                value={newDoc.experience}
                                onChange={(e) => setNewDoc({ ...newDoc, experience: e.target.value })}
                                required
                            />
                        </div>
                        <div className="input-group" style={{ marginBottom: 0 }}>
                            <label>Education</label>
                            <input
                                type="text"
                                placeholder="M.D. Neurology - Harvard"
                                value={newDoc.education}
                                onChange={(e) => setNewDoc({ ...newDoc, education: e.target.value })}
                                required
                            />
                        </div>
                        <div className="input-group" style={{ marginBottom: 0 }}>
                            <label>Hospital</label>
                            <input
                                type="text"
                                placeholder="Mayo Clinic"
                                value={newDoc.hospital}
                                onChange={(e) => setNewDoc({ ...newDoc, hospital: e.target.value })}
                                required
                            />
                        </div>
                        <div className="input-group" style={{ marginBottom: 0 }}>
                            <label>Location</label>
                            <input
                                type="text"
                                placeholder="Rochester, MN"
                                value={newDoc.location}
                                onChange={(e) => setNewDoc({ ...newDoc, location: e.target.value })}
                                required
                            />
                        </div>
                        <div className="input-group" style={{ gridColumn: 'span 2', marginBottom: 0 }}>
                            <label>Professional Bio</label>
                            <textarea
                                placeholder="Enter specialist bio..."
                                style={{ width: '100%', padding: '12px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '12px', color: 'white', minHeight: '100px' }}
                                value={newDoc.bio}
                                onChange={(e) => setNewDoc({ ...newDoc, bio: e.target.value })}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ gridColumn: 'span 2' }}>Add Specialist</button>
                    </form>
                </motion.div>
            )}

            <div style={{ display: 'grid', gap: '20px' }}>
                {doctors.map((doc, i) => (
                    <motion.div
                        key={doc._id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="card"
                        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                    >
                        {editingId === doc._id ? (
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', flex: 1, marginRight: '20px' }}>
                                <div className="input-group" style={{ marginBottom: 0 }}>
                                    <label style={{ fontSize: '0.7rem', opacity: 0.7 }}>Name</label>
                                    <input
                                        style={{ width: '100%', padding: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white' }}
                                        value={editForm.name}
                                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                    />
                                </div>
                                <div className="input-group" style={{ marginBottom: 0 }}>
                                    <label style={{ fontSize: '0.7rem', opacity: 0.7 }}>Specialty</label>
                                    <input
                                        style={{ width: '100%', padding: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white' }}
                                        value={editForm.specialty}
                                        onChange={(e) => setEditForm({ ...editForm, specialty: e.target.value })}
                                    />
                                </div>
                                <div className="input-group" style={{ marginBottom: 0 }}>
                                    <label style={{ fontSize: '0.7rem', opacity: 0.7 }}>Hospital</label>
                                    <input
                                        style={{ width: '100%', padding: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white' }}
                                        value={editForm.hospital}
                                        onChange={(e) => setEditForm({ ...editForm, hospital: e.target.value })}
                                    />
                                </div>
                                <div className="input-group" style={{ marginBottom: 0 }}>
                                    <label style={{ fontSize: '0.7rem', opacity: 0.7 }}>Location</label>
                                    <input
                                        style={{ width: '100%', padding: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white' }}
                                        value={editForm.location}
                                        onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                                    />
                                </div>
                                <div className="input-group" style={{ gridColumn: 'span 2', marginBottom: 0 }}>
                                    <label style={{ fontSize: '0.7rem', opacity: 0.7 }}>Bio</label>
                                    <textarea
                                        style={{ width: '100%', padding: '8px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white', minHeight: '60px' }}
                                        value={editForm.bio}
                                        onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                                    />
                                </div>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                                <div style={{
                                    width: '50px',
                                    height: '50px',
                                    borderRadius: '12px',
                                    background: 'rgba(99, 102, 241, 0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--primary)'
                                }}>
                                    <User size={24} />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>{doc.name}</h3>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '2px' }}>{doc.specialty} • {doc.experience}</p>
                                    <p style={{ color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 600 }}>{doc.hospital} • {doc.location}</p>
                                </div>
                            </div>
                        )}


                        <div style={{ display: 'flex', gap: '10px' }}>
                            {editingId === doc._id ? (
                                <>
                                    <button onClick={handleUpdate} className="btn btn-ghost" style={{ padding: '8px', color: '#10b981' }}><Check size={20} /></button>
                                    <button onClick={() => setEditingId(null)} className="btn btn-ghost" style={{ padding: '8px', color: '#ef4444' }}><X size={20} /></button>
                                </>
                            ) : (
                                <>
                                    <button onClick={() => handleEdit(doc)} className="btn btn-ghost" style={{ padding: '8px' }} title="Edit"><Edit2 size={18} /></button>
                                    <button onClick={() => handleDelete(doc._id)} className="btn btn-ghost" style={{ padding: '8px', color: '#ef4444' }} title="Delete"><Trash2 size={18} /></button>
                                </>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default ManageDoctors;
