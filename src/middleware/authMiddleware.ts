import { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { User } from '../models/User';
import { verifyJwt } from '../utils/jwt';

export const authMiddleware = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    res.status(StatusCodes.UNAUTHORIZED).json({ success: false, message: 'Unauthorized' });
    return;
  }

  const token = authHeader.split(' ')[1];
  const payload = verifyJwt(token);
  const user = await User.findById(payload.id).select('_id role status');

  if (!user || user.status === 'inactive') {
    res.status(StatusCodes.UNAUTHORIZED).json({ success: false, message: 'Unauthorized' });
    return;
  }

  req.user = { id: user._id.toString(), role: user.role };
  next();
};
