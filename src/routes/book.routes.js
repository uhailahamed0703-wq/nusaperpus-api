
import { Router } from 'express';
import * as books from '../controllers/book.controller.js';
import { validate } from '../middlewares/validate.js';
import {
  createBookSchema,
  updateBookSchema,
} from '../validators/book.schema.js';

const router = Router();

// GET all books
router.get('/', books.index);

// GET book by ID
router.get('/:id', books.show);

// POST create book
router.post('/', validate(createBookSchema), books.store);

// PUT update book
router.put('/:id', validate(updateBookSchema), books.update);

export default router;
