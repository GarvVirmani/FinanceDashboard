import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { userService } from '../services/userService';
import { catchAsync } from '../utils/catchAsync';
import { sendResponse } from '../utils/sendResponse';

export const getUsers = catchAsync(async (_req: Request, res: Response) => {
  const users = await userService.getAllUsers();
  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: 'Users fetched successfully',
    data: users,
  });
});

export const updateUser = catchAsync(async (req: Request, res: Response) => {
  const user = await userService.updateUser(req.params.id, req.body);
  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: 'User updated successfully',
    data: user,
  });
});

export const updateUserStatus = catchAsync(async (req: Request, res: Response) => {
  const user = await userService.updateUserStatus(req.params.id, req.body.status);
  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: 'User status updated successfully',
    data: user,
  });
});

export const deleteUser = catchAsync(async (req: Request, res: Response) => {
  await userService.deleteUser(req.params.id);
  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: 'User deleted successfully',
  });
});
