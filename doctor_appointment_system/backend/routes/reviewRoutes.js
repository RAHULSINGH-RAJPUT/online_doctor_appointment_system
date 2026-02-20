import express from 'express';
import Review from '../models/Review.js';
import Appointment from '../models/Appointment.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// @desc    Create new review
// @route   POST /api/reviews
// @access  Private
router.post('/', protect, async (req, res, next) => {
    try {
        const { doctorId, appointmentId, rating, comment } = req.body;

        if (!doctorId || !appointmentId || !rating || !comment) {
            res.status(400);
            throw new Error('All fields are required');
        }

        const appointment = await Appointment.findById(appointmentId);

        if (!appointment) {
            res.status(404);
            throw new Error('Appointment not found');
        }

        if (appointment.user.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('Not authorized to review this appointment');
        }

        const alreadyReviewed = await Review.findOne({ appointment: appointmentId });
        if (alreadyReviewed) {
            res.status(400);
            throw new Error('Appointment already reviewed');
        }

        const review = new Review({
            user: req.user._id,
            doctor: doctorId,
            appointment: appointmentId,
            rating: Number(rating),
            comment
        });

        await review.save();
        res.status(201).json({ message: 'Review added' });
    } catch (error) {
        next(error);
    }
});

// @desc    Get reviews for a doctor
// @route   GET /api/reviews/doctor/:id
// @access  Public
router.get('/doctor/:id', async (req, res, next) => {
    try {
        const reviews = await Review.find({ doctor: req.params.id }).populate('user', 'name');
        res.json(reviews);
    } catch (error) {
        next(error);
    }
});

export default router;
