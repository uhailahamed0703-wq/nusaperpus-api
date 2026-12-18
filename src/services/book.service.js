
import { prisma } from '../lib/prisma.js';
import { HttpError } from '../utils/HttpError.js';

// GET all books
export const listBooks = async () => {
  return await prisma.book.findMany({
    orderBy: { id: 'asc' },
  });
};

// GET book by ID
export const getBook = async (id) => {
  const book = await prisma.book.findUnique({
    where: { id },
  });

  if (!book) {
    throw new HttpError(404, 'Book not found');
  }

  return book;
};

// POST create a new book
export const createBook = async (data) => {
  return await prisma.book.create({
    data,
  });
};

// PUT update an existing book
export const updateBook = async (id, data) => {
  return await prisma.book.update({
    where: { id },
    data,
  });
};
