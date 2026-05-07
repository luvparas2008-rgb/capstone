import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import User from '../models/User.js';

const router = express.Router();

router.use(requireAuth);

router.get('/', async (req, res) => {
  const user = await User.findById(req.user.id).select('profiles');
  res.json(user?.profiles || []);
});

router.post('/', async (req, res) => {
  const { name, avatar } = req.body;
  if (!name || !avatar) return res.status(400).json({ message: 'Name and avatar are required' });

  const user = await User.findByIdAndUpdate(
    req.user.id,
    { $push: { profiles: { name, avatar } } },
    { new: true, select: 'profiles' }
  );
  res.status(201).json(user.profiles);
});

router.patch('/:profileId/progress/:movieId', async (req, res) => {
  const { profileId, movieId } = req.params;
  const { played, playedSeconds } = req.body;
  const path = `profiles.$.progress.${movieId}`;

  const user = await User.findOneAndUpdate(
    { _id: req.user.id, 'profiles._id': profileId },
    { $set: { [path]: { played, playedSeconds, updatedAt: new Date() } } },
    { new: true, select: 'profiles' }
  );

  res.json(user?.profiles.id(profileId)?.progress || {});
});

export default router;
