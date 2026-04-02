import bcrypt from 'bcrypt';
import { StatusCodes } from 'http-status-codes';
import { IUserRole, User } from '../models/User';
import { ApiError } from '../utils/ApiError';
import { signJwt } from '../utils/jwt';

interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role?: IUserRole;
}

interface LoginInput {
  email: string;
  password: string;
}

export const authService = {
  async register(payload: RegisterInput) {
    const existing = await User.findOne({ email: payload.email.toLowerCase() });
    if (existing) {
      throw new ApiError(StatusCodes.CONFLICT, 'Email already in use');
    }

    const passwordHash = await bcrypt.hash(payload.password, 10);
    const user = await User.create({
      name: payload.name,
      email: payload.email.toLowerCase(),
      passwordHash,
      role: payload.role ?? 'VIEWER',
    });

    return user;
  },

  async login(payload: LoginInput) {
    const user = await User.findOne({ email: payload.email.toLowerCase() });
    if (!user || user.status !== 'active') {
      throw new ApiError(StatusCodes.UNAUTHORIZED, 'Invalid credentials');
    }

    const match = await bcrypt.compare(payload.password, user.passwordHash);
    if (!match) {
      throw new ApiError(StatusCodes.UNAUTHORIZED, 'Invalid credentials');
    }

    const token = signJwt({ id: user._id.toString(), role: user.role });
    return { token, user };
  },
};
