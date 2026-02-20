import express from 'express';
import Doctor from '../models/Doctor.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// @desc    Get all doctors with optional filtering
// @route   GET /api/doctors
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { specialty, minExp, search } = req.query;
        let query = {};

        if (specialty && specialty !== 'All') {
            query.specialty = specialty;
        }

        if (minExp) {
            query.experience = { $gte: parseInt(minExp) };
        }

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { specialty: { $regex: search, $options: 'i' } },
                { hospital: { $regex: search, $options: 'i' } }
            ];
        }

        const doctors = await Doctor.find(query);
        res.json(doctors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Get single doctor
// @route   GET /api/doctors/:id
// @access  Public
router.get('/:id', async (req, res) => {
    const doctor = await Doctor.findById(req.params.id);
    if (doctor) {
        res.json(doctor);
    } else {
        res.status(404).json({ message: 'Doctor not found' });
    }
});

// @desc    Create a doctor
// @route   POST /api/doctors
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
    const { name, specialty, experience, education, hospital, location, bio, rating } = req.body;

    const doctor = new Doctor({
        name,
        specialty,
        experience,
        education,
        hospital,
        location,
        bio,
        rating
    });

    const createdDoctor = await doctor.save();
    res.status(201).json(createdDoctor);
});

// @desc    Update a doctor
// @route   PUT /api/doctors/:id
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
    const { name, specialty, experience, education, hospital, location, bio, rating } = req.body;

    const doctor = await Doctor.findById(req.params.id);

    if (doctor) {
        doctor.name = name || doctor.name;
        doctor.specialty = specialty || doctor.specialty;
        doctor.experience = experience || doctor.experience;
        doctor.education = education || doctor.education;
        doctor.hospital = hospital || doctor.hospital;
        doctor.location = location || doctor.location;
        doctor.bio = bio || doctor.bio;
        doctor.rating = rating || doctor.rating;

        const updatedDoctor = await doctor.save();
        res.json(updatedDoctor);
    } else {
        res.status(404).json({ message: 'Doctor not found' });
    }
});

// @desc    Delete a doctor
// @route   DELETE /api/doctors/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
    const doctor = await Doctor.findById(req.params.id);

    if (doctor) {
        await doctor.deleteOne();
        res.json({ message: 'Doctor removed' });
    } else {
        res.status(404).json({ message: 'Doctor not found' });
    }
});

export default router;
