import { NextFunction, Request, Response } from 'express';
import { User } from '../models/User';
import { verifyJwt } from '../utils/jwt';

export const optionalAuthMiddleware = async (
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith('Bearer ')) {
    next();
    return;
  }

  try {
    const token = authHeader.split(' ')[1];
    const payload = verifyJwt(token);
    const user = await User.findById(payload.id).select('_id role status');
    if (user && user.status === 'active') {
      req.user = { id: user._id.toString(), role: user.role };
    }
  } catch (_err) {
    // Intentionally ignore invalid token for optional auth.
  }

  next();
};
