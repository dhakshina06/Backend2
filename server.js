import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
const mongodbUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/lifetimecare';
mongoose
  .connect(mongodbUri)
  .then(() => console.log('Connected to MongoDB database successfully'))
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    console.error('Please make sure your MongoDB server is running locally or check MONGODB_URI in your backend/.env file');
  });

// Routes
app.use('/api/auth', authRoutes);

// Simple health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Life Time Care API is running' });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
