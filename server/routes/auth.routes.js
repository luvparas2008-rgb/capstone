import crypto from 'node:crypto';
import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();
const jwtSecret = process.env.JWT_SECRET || 'streamvault-dev-secret-change-me';

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

function signToken(user) {
  return jwt.sign({ id: user._id, email: user.email }, jwtSecret, { expiresIn: '7d' });
}

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: 'Name, email, and password are required' });

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: 'Email is already registered' });

  const passwordHash = hashPassword(password);
  const user = await User.create({
    name,
    email,
    passwordHash,
    profiles: [
      {
        name,
        avatar: `https://api.dicebear.com/8.x/thumbs/svg?seed=${encodeURIComponent(name)}`
      }
    ]
  });

  res.status(201).json({ token: signToken(user), user: { id: user._id, name: user.name, email: user.email } });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const valid = hashPassword(password) === user.passwordHash;
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

  res.json({ token: signToken(user), user: { id: user._id, name: user.name, email: user.email } });
});

export default router;
