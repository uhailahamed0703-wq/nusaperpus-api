
import { Router } from 'express';
import * as loans from '../controllers/loan.controller.js';
import { validate } from '../middlewares/validate.js';
import {
  createLoanSchema,
  updateLoanSchema,
} from '../validators/loan.schema.js';

const router = Router();

// GET all loans
router.get('/', loans.index);

// GET loan by ID
router.get('/:id', loans.show);

// POST create loan
router.post('/', validate(createLoanSchema), loans.store);

// PUT update loan
router.put('/:id', validate(updateLoanSchema), loans.update);

export default router;
