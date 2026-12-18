
import { z } from 'zod';

// Validation for creating a member
export const createMemberSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
});

// Validation for updating a member
export const updateMemberSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
});
