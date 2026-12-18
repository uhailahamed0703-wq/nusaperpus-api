
import { Router } from 'express';
import * as members from '../controllers/member.controller.js';
import { validate } from '../middlewares/validate.js';
import {
  createMemberSchema,
  updateMemberSchema,
} from '../validators/member.schema.js';

const router = Router();

// GET all members
router.get('/', members.index);

// GET member by ID
router.get('/:id', members.show);

// POST create member
router.post('/', validate(createMemberSchema), members.store);

// PUT update member
router.put('/:id', validate(updateMemberSchema), members.update);

export default router;
