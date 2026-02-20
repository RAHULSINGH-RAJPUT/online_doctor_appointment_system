import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    specialty: { type: String, required: true },
    experience: { type: String, required: true },
    education: { type: String, required: true },
    hospital: { type: String, required: true },
    location: { type: String, required: true },
    bio: { type: String, required: true },
    rating: { type: Number, default: 4.8 }
}, { timestamps: true });

const Doctor = mongoose.model('Doctor', doctorSchema);
export default Doctor;
