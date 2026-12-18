
import { prisma } from '../lib/prisma.js';
import { HttpError } from '../utils/HttpError.js';

// GET all loans
export const listLoans = async () => {
  return await prisma.loan.findMany({
    include: {
      book: true,
      member: true,
    },
    orderBy: { id: 'asc' },
  });
};

// GET loan by ID
export const getLoan = async (id) => {
  const loan = await prisma.loan.findUnique({
    where: { id },
    include: {
      book: true,
      member: true,
    },
  });

  if (!loan) {
    throw new HttpError(404, 'Loan not found');
  }

  return loan;
};

// POST create loan
export const createLoan = async (data) => {
  return await prisma.loan.create({
    data,
    include: {
      book: true,
      member: true,
    },
  });
};

// PUT update loan
export const updateLoan = async (id, data) => {
  return await prisma.loan.update({
    where: { id },
    data: {
      returnedAt: data.returnedAt
        ? new Date(data.returnedAt)
        : null,
    },
    include: {
      book: true,
      member: true,
    },
  });
};
