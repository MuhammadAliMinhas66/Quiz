import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import connectDB from './config/dbConnection.js';
import contactRoutes from './routes/contactRoutes.js';

dotenv.config();

const app = express();

// Middleware hn so frontend backend k sath easily connect ho jaey without errors xd
app.use(express.json());
app.use(cors());

// console ma logs dekhne hn meje 
app.use(morgan('dev'));

// Connect kr rha ha db k sath
connectDB();

// routes hn yar
app.use('/api', contactRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server chal raha hai port ${PORT} pe`);
});