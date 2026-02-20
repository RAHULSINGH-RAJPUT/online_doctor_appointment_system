import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Doctor from './models/Doctor.js';

dotenv.config();

const doctors = [
    {
        name: "Dr. Sarah Mitchell",
        specialty: "Cardiology",
        experience: "15 Years",
        education: "Johns Hopkins University",
        hospital: "Central Heart Institute",
        location: "New York, NY",
        bio: "Specialist in non-invasive cardiology and preventative heart care.",
        rating: 4.9
    },
    {
        name: "Dr. James Wilson",
        specialty: "Neurology",
        experience: "12 Years",
        education: "Stanford Medical School",
        hospital: "Neuroscience Center",
        location: "San Francisco, CA",
        bio: "Expert in neurodegenerative disorders and advanced migraine treatment.",
        rating: 4.8
    },
    {
        name: "Dr. Elena Rodriguez",
        specialty: "Dermatology",
        experience: "8 Years",
        education: "Harvard Medical School",
        hospital: "Skin & Beauty Clinic",
        location: "Miami, FL",
        bio: "Focused on clinical dermatology and innovative laser treatments.",
        rating: 4.7
    }
    
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/doctor_appointment');
        console.log('Connected to MongoDB for seeding...');

        const count = await Doctor.countDocuments();
        if (count === 0) {
            await Doctor.insertMany(doctors);
            console.log('Database seeded with initial doctors!');
        } else {
            console.log('Database already has data. Skipping seed.');
        }

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDB();
