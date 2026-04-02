import { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { IUserRole } from '../models/User';

export const roleMiddleware = (allowedRoles: IUserRole[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      res.status(StatusCodes.FORBIDDEN).json({ success: false, message: 'Forbidden' });
      return;
    }
    next();
  };
};
