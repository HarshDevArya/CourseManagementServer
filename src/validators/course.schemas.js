import { z } from 'zod';

export const createCourseSchema = z.object({
  title: z.string().min(2).max(200),
  description: z.string().max(5000).optional().default(''),
  instructor: z.string().min(2).max(200),
  seats: z.number().int().min(0).default(0),
  startsAt: z.coerce.date().optional(),
  endsAt: z.coerce.date().optional(),
});

export const updateCourseSchema = createCourseSchema.partial();


