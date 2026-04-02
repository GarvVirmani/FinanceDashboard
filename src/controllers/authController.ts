import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { User } from '../models/User';
import { authService } from '../services/authService';
import { catchAsync } from '../utils/catchAsync';
import { sendResponse } from '../utils/sendResponse';

export const register = catchAsync(async (req: Request, res: Response) => {
  const totalUsers = await User.countDocuments();
  if (totalUsers > 0 && req.user?.role !== 'ADMIN') {
    sendResponse(res, StatusCodes.FORBIDDEN, {
      success: false,
      message: 'Only ADMIN can register users',
    });
    return;
  }

  const user = await authService.register(req.body);
  sendResponse(res, StatusCodes.CREATED, {
    success: true,
    message: 'User registered successfully',
    data: { user: { ...user.toObject(), passwordHash: undefined } },
  });
});

export const login = catchAsync(async (req: Request, res: Response) => {
  const result = await authService.login(req.body);
  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: 'Login successful',
    data: {
      token: result.token,
      user: {
        _id: result.user._id,
        name: result.user.name,
        email: result.user.email,
        role: result.user.role,
        status: result.user.status,
      },
    },
  });
});
