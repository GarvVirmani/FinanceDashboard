import { z } from 'zod';

export const updateUserSchema = z.object({
  params: z.object({
    id: z.string().min(1),
  }),
  body: z.object({
    name: z.string().min(2).optional(),
    role: z.enum(['VIEWER', 'ANALYST', 'ADMIN']).optional(),
    email: z.string().email().optional(),
  }),
});

export const updateUserStatusSchema = z.object({
  params: z.object({
    id: z.string().min(1),
  }),
  body: z.object({
    status: z.enum(['active', 'inactive']),
  }),
});
