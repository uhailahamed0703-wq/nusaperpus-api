
import { z } from 'zod';

// Validation for creating a book
export const createBookSchema = z.object({
  isbn: z.string().length(13),
  title: z.string().min(1).max(200),
  author: z.string().min(1),
  stock: z.number().int().min(0).default(1),
});

// Validation for updating a book
export const updateBookSchema = z.object({
  isbn: z.string().length(13),
  title: z.string().min(1).max(200),
  author: z.string().min(1),
  stock: z.number().int().min(0),
});
