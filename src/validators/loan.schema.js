
import { z } from 'zod';

// Validation for creating a loan
export const createLoanSchema = z.object({
  bookId: z.number().int().positive(),
  memberId: z.number().int().positive(),
});

// Validation for updating a loan
export const updateLoanSchema = z.object({
  returnedAt: z.string().datetime().nullable(),
});
