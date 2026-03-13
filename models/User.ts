import { Schema, model, models } from 'mongoose';

const userSchema = new Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true, index: true },
  phone: { type: String, default: '' },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['user', 'admin'], default: 'user', index: true },
  faceData: {
    descriptor: [{ type: Number }],
    updatedAt: { type: Date }
  },
  faceRegistered: { type: Boolean, default: false },
  lastFaceVerifiedAt: { type: Date }
}, { timestamps: true });

const User = models.User || model('User', userSchema);
export default User;
