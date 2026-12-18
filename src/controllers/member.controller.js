
import * as memberService from '../services/member.service.js';

// GET /api/members
export const index = async (req, res) => {
  const members = await memberService.listMembers();

  res.status(200).json(members);
};

// GET /api/members/:id
export const show = async (req, res) => {
  const id = Number(req.params.id);

  const member = await memberService.getMember(id);

  res.status(200).json(member);
};

// POST /api/members
export const store = async (req, res) => {
  const member = await memberService.createMember(req.body);

  res.status(201).json(member);
};

// PUT /api/members/:id
export const update = async (req, res) => {
  const id = Number(req.params.id);

  const member = await memberService.updateMember(id, req.body);

  res.status(200).json(member);
};
