
import * as loanService from '../services/loan.service.js';

// GET /api/loans
export const index = async (req, res) => {
  const loans = await loanService.listLoans();
  res.status(200).json(loans);
};

// GET /api/loans/:id
export const show = async (req, res) => {
  const id = Number(req.params.id);
  const loan = await loanService.getLoan(id);
  res.status(200).json(loan);
};

// POST /api/loans
export const store = async (req, res) => {
  const loan = await loanService.createLoan(req.body);
  res.status(201).json(loan);
};

// PUT /api/loans/:id
export const update = async (req, res) => {
  const id = Number(req.params.id);
  const loan = await loanService.updateLoan(id, req.body);
  res.status(200).json(loan);
};
