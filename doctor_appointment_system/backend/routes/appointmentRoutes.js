import express from 'express';
import Appointment from '../models/Appointment.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// @desc    Book a new appointment
// @route   POST /api/appointments
// @access  Private
router.post('/', protect, async (req, res) => {
    const { doctorId, date, time, fee } = req.body;

    const appointment = new Appointment({
        user: req.user._id,
        doctor: doctorId,
        date,
        time,
        fee
    });

    const createdAppointment = await appointment.save();
    res.status(201).json(createdAppointment);
});

// @desc    Get user appointments
// @route   GET /api/appointments/my
// @access  Private
router.get('/my', protect, async (req, res) => {
    const appointments = await Appointment.find({ user: req.user._id }).populate('doctor', 'name specialty');
    res.json(appointments);
});

// @desc    Get all appointments (Admin)
// @route   GET /api/appointments
// @access  Private/Admin
router.get('/', protect, admin, async (req, res) => {
    const appointments = await Appointment.find({}).populate('user', 'name email').populate('doctor', 'name specialty');
    res.json(appointments);
});

// @desc    Cancel appointment
// @route   PUT /api/appointments/:id/cancel
// @access  Private
router.put('/:id/cancel', protect, async (req, res) => {
    const appointment = await Appointment.findById(req.params.id);

    if (appointment) {
        if (appointment.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(401).json({ message: 'Not authorized' });
        }

        appointment.status = 'canceled';
        const updatedAppointment = await appointment.save();
        res.json(updatedAppointment);
    } else {
        res.status(404).json({ message: 'Appointment not found' });
    }
});

export default router;
