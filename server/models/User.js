import mongoose from 'mongoose';

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    avatar: { type: String, required: true },
    myList: { type: Array, default: [] },
    progress: { type: Map, of: Object, default: {} }
  },
  { timestamps: true }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    profiles: { type: [profileSchema], default: [] }
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
