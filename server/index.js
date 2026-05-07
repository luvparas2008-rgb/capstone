import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.routes.js';
import profileRoutes from './routes/profile.routes.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'streamvault-api' });
});

app.use('/api/auth', authRoutes);
app.use('/api/profiles', profileRoutes);

async function start() {
  try {
    if (process.env.MONGO_URI) {
      await mongoose.connect(process.env.MONGO_URI);
      console.log('MongoDB connected');
    } else {
      console.log('MONGO_URI missing, API started without database connection');
    }
    app.listen(port, () => console.log(`API running on http://localhost:${port}`));
  } catch (error) {
    console.error('API startup failed:', error);
    process.exit(1);
  }
}

start();
