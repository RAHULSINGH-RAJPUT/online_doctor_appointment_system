import express from 'express';
import User from '../models/User.js';
import Doctor from '../models/Doctor.js';
import Appointment from '../models/Appointment.js';
import Review from '../models/Review.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// @desc    Get admin analytics stats
// @route   GET /api/users/stats
// @access  Private/Admin
router.get('/stats', protect, admin, async (req, res) => {
    try {
        const userCount = await User.countDocuments();
        const doctorCount = await Doctor.countDocuments();
        const appointmentCount = await Appointment.countDocuments();
        const totalRevenue = await Appointment.aggregate([
            { $match: { status: { $ne: 'canceled' } } },
            { $group: { _id: null, total: { $sum: '$fee' } } }
        ]);

        const monthlyData = await Appointment.aggregate([
            { $match: { status: { $ne: 'canceled' } } },
            {
                $group: {
                    _id: { $month: '$createdAt' },
                    count: { $sum: 1 },
                    revenue: { $sum: '$fee' }
                }
            },
            { $sort: { '_id': 1 } }
        ]);

        const specialtyDistribution = await Doctor.aggregate([
            { $group: { _id: '$specialty', count: { $sum: 1 } } }
        ]);

        res.json({
            users: userCount,
            doctors: doctorCount,
            appointments: appointmentCount,
            revenue: totalRevenue[0]?.total || 0,
            monthlyData,
            specialtyDistribution
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
router.get('/', protect, admin, async (req, res) => {
    const users = await User.find({}).select('-password');
    res.json(users);
});

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
    const user = await User.findById(req.params.id);

    if (user) {
        if (user.role === 'admin' && user.email === 'admin@example.com') {
            return res.status(400).json({ message: 'Cannot delete primary admin account' });
        }
        await user.deleteOne();
        res.json({ message: 'User removed' });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

export default router;
