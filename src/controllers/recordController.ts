import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { recordService } from '../services/recordService';
import { catchAsync } from '../utils/catchAsync';
import { sendResponse } from '../utils/sendResponse';

export const createRecord = catchAsync(async (req: Request, res: Response) => {
  const record = await recordService.createRecord({ ...req.body, createdBy: req.user!.id });
  sendResponse(res, StatusCodes.CREATED, {
    success: true,
    message: 'Record created successfully',
    data: record,
  });
});

export const getRecords = catchAsync(async (req: Request, res: Response) => {
  const result = await recordService.getRecords({
    dateRange: req.query.dateRange as string | undefined,
    category: req.query.category as string | undefined,
    type: req.query.type as 'income' | 'expense' | undefined,
    page: req.query.page ? Number(req.query.page) : 1,
    limit: req.query.limit ? Number(req.query.limit) : 10,
  });

  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: 'Records fetched successfully',
    data: result.data,
    meta: result.meta,
  });
});

export const getRecordById = catchAsync(async (req: Request, res: Response) => {
  const record = await recordService.getRecordById(req.params.id);
  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: 'Record fetched successfully',
    data: record,
  });
});

export const updateRecord = catchAsync(async (req: Request, res: Response) => {
  const record = await recordService.updateRecord(req.params.id, req.body);
  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: 'Record updated successfully',
    data: record,
  });
});

export const deleteRecord = catchAsync(async (req: Request, res: Response) => {
  await recordService.deleteRecord(req.params.id);
  sendResponse(res, StatusCodes.OK, {
    success: true,
    message: 'Record deleted successfully',
  });
});
