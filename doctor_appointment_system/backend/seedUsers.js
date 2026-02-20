import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const seedAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/doctor_appointment');
        console.log('Connected to MongoDB for user seeding...');

        const adminEmail = 'admin@example.com';
        const adminExists = await User.findOne({ email: adminEmail });

        if (!adminExists) {
            await User.create({
                name: 'System Admin',
                email: adminEmail,
                password: 'admin123', // In a real app, this should be a secure environment variable
                role: 'admin'
            });
            console.log('Default admin user created: admin@example.com / admin123');
        } else {
            adminExists.role = 'admin';
            await adminExists.save();
            console.log('Admin user already exists. Verified admin role.');
        }

        process.exit(0);
    } catch (error) {
        console.error('Error seeding admin user:', error);
        process.exit(1);
    }
};
seedAdmin();
