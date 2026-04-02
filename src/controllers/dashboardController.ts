import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { dashboardService } from '../services/dashboardService';
import { catchAsync } from '../utils/catchAsync';
import { sendResponse } from '../utils/sendResponse';

export const getSummary = catchAsync(async (_req: Request, res: Response) => {
  const data = await dashboardService.summary();
  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: 'Dashboard summary fetched successfully',
    data,
  });
});

export const getCategoryTotals = catchAsync(async (_req: Request, res: Response) => {
  const data = await dashboardService.categoryTotals();
  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: 'Category totals fetched successfully',
    data,
  });
});

export const getMonthlyTrend = catchAsync(async (_req: Request, res: Response) => {
  const data = await dashboardService.monthlyTrend();
  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: 'Monthly trend fetched successfully',
    data,
  });
});

export const getRecent = catchAsync(async (_req: Request, res: Response) => {
  const data = await dashboardService.recent();
  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: 'Recent records fetched successfully',
    data,
  });
});
