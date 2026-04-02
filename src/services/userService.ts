import { StatusCodes } from 'http-status-codes';
import { IUserRole, IUserStatus, User } from '../models/User';
import { ApiError } from '../utils/ApiError';

export const userService = {
  async getAllUsers() {
    return User.find().select('-passwordHash').sort({ createdAt: -1 });
  },

  async updateUser(id: string, payload: { name?: string; email?: string; role?: IUserRole }) {
    const user = await User.findByIdAndUpdate(id, payload, { new: true, runValidators: true }).select(
      '-passwordHash',
    );
    if (!user) {
      throw new ApiError(StatusCodes.NOT_FOUND, 'User not found');
    }
    return user;
  },

  async updateUserStatus(id: string, status: IUserStatus) {
    const user = await User.findByIdAndUpdate(id, { status }, { new: true, runValidators: true }).select(
      '-passwordHash',
    );
    if (!user) {
      throw new ApiError(StatusCodes.NOT_FOUND, 'User not found');
    }
    return user;
  },

  async deleteUser(id: string) {
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      throw new ApiError(StatusCodes.NOT_FOUND, 'User not found');
    }
  },
};
