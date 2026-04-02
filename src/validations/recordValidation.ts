import { z } from 'zod';

export const createRecordSchema = z.object({
  body: z.object({
    amount: z.number().positive(),
    type: z.enum(['income', 'expense']),
    category: z.string().min(1),
    date: z.string().datetime(),
    description: z.string().optional(),
  }),
});

export const updateRecordSchema = z.object({
  params: z.object({
    id: z.string().min(1),
  }),
  body: z.object({
    amount: z.number().positive().optional(),
    type: z.enum(['income', 'expense']).optional(),
    category: z.string().min(1).optional(),
    date: z.string().datetime().optional(),
    description: z.string().optional(),
  }),
});

export const queryRecordsSchema = z.object({
  query: z.object({
    dateRange: z.string().optional(),
    category: z.string().optional(),
    type: z.enum(['income', 'expense']).optional(),
    page: z.string().optional(),
    limit: z.string().optional(),
  }),
});
