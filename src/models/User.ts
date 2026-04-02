import mongoose, { Document, Model, Schema } from 'mongoose';

export type IUserRole = 'VIEWER' | 'ANALYST' | 'ADMIN';
export type IUserStatus = 'active' | 'inactive';

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: IUserRole;
  status: IUserStatus;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, index: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['VIEWER', 'ANALYST', 'ADMIN'], default: 'VIEWER' },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  },
  { timestamps: true },
);

export const User: Model<IUser> = mongoose.model<IUser>('User', userSchema);
