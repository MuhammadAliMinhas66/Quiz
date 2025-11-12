import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema({
  naam: {
    type: String,
    required: [true, 'Naam zaruri hai'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email zaruri hai'],
    unique: true,
    trim: true,
    lowercase: true
  }
}, { timestamps: true });

contactSchema.index({ email: 1 }, { unique: true });

export default mongoose.model('Contact', contactSchema);