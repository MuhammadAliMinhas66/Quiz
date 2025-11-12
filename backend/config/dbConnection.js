import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;
    
    await mongoose.connect(mongoURI);
    
    console.log('MongoDB Atlas se successfully connect ho gaya');
  } catch (galti) {
    console.error('MongoDB connection mein masla:', galti.message);
    process.exit(1);
  }
};

export default connectDB;