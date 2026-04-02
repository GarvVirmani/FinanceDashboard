import { NextFunction, Request, Response } from 'express';
import { z } from 'zod';

export const validateRequest = (schema: z.AnyZodObject) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse({
      body: req.body,
      query: req.query,
      params: req.params,
    });

    if (!result.success) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        details: result.error.flatten(),
      });
      return;
    }

    next();
  };
};
