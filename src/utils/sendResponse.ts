import { Response } from 'express';

interface IResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  meta?: Record<string, unknown>;
}

export const sendResponse = <T>(res: Response, statusCode: number, payload: IResponse<T>): void => {
  res.status(statusCode).json(payload);
};
