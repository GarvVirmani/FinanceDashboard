import jwt, { Secret, SignOptions } from 'jsonwebtoken';
import { env } from '../config/env';
import { IUserRole } from '../models/User';

export interface IJwtPayload {
  id: string;
  role: IUserRole;
}

export const signJwt = (payload: IJwtPayload): string => {
  return jwt.sign(payload, env.jwtSecret as Secret, { expiresIn: env.jwtExpiresIn } as SignOptions);
};

export const verifyJwt = (token: string): IJwtPayload => {
  return jwt.verify(token, env.jwtSecret) as IJwtPayload;
};
