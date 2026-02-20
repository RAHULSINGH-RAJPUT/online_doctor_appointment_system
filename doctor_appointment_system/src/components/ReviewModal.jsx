import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, X } from 'lucide-react';
import API from '../api/axios';

const ReviewModal = ({ appointment, onClose, onSuccess }) => {
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await API.post('/reviews', {
                doctorId: appointment.doctor._id,
                appointmentId: appointment._id,
                rating,
                comment
            });
            onSuccess();
            onClose();
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to submit review');
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.8)', zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
        >
            <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="card"
                style={{ maxWidth: '500px', width: '100%', position: 'relative' }}
            >
                <button onClick={onClose} style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>
                    <X size={24} />
                </button>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Rate your visit with <span style={{ color: 'var(--primary)' }}>{appointment.doctor.name}</span></h2>

                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '32px', justifyContent: 'center' }}>
                        {[1, 2, 3, 4, 5].map((num) => (
                            <Star
                                key={num}
                                size={32}
                                fill={num <= rating ? "#f59e0b" : "none"}
                                stroke={num <= rating ? "#f59e0b" : "var(--text-muted)"}
                                style={{ cursor: 'pointer' }}
                                onClick={() => setRating(num)}
                            />
                        ))}
                    </div>

                    <div className="input-group">
                        <label>Your Feedback</label>
                        <textarea
                            required
                            placeholder="How was your experience?"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            style={{ width: '100%', height: '120px', padding: '16px', borderRadius: '12px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', color: 'white', outline: 'none' }}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                        {loading ? 'Submitting...' : 'Submit Review'}
                    </button>
                </form>
            </motion.div>
        </motion.div>
    );
};

export default ReviewModal;
