
import { prisma } from '../lib/prisma.js';
import { HttpError } from '../utils/HttpError.js';

// GET all members
export const listMembers = async () => {
  return await prisma.member.findMany({
    orderBy: { id: 'asc' },
  });
};

// GET member by ID
export const getMember = async (id) => {
  const member = await prisma.member.findUnique({
    where: { id },
  });

  if (!member) {
    throw new HttpError(404, 'Member not found');
  }

  return member;
};

// POST create member
export const createMember = async (data) => {
  return await prisma.member.create({
    data,
  });
};

// PUT update member
export const updateMember = async (id, data) => {
  return await prisma.member.update({
    where: { id },
    data,
  });
};
