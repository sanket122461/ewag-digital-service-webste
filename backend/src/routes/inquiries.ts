import { Router } from 'express';
import { prisma } from '../lib/db';

const router = Router();

// GET all inquiries (admin only)
router.get('/', async (req, res) => {
  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: 'desc' },
  });
  res.json(inquiries);
});

// GET single inquiry
router.get('/:id', async (req, res) => {
  const inquiry = await prisma.inquiry.findUnique({
    where: { id: req.params.id },
  });
  if (!inquiry) return res.status(404).json({ error: 'Not found' });
  res.json(inquiry);
});

// POST new inquiry
router.post('/', async (req, res) => {
  const { name, email, phone, business, businessType, service, message } = req.body;

  const inquiry = await prisma.inquiry.create({
    data: { name, email, phone, business, businessType, service, message },
  });
  res.status(201).json(inquiry);
});

// PUT update inquiry status
router.put('/:id/status', async (req, res) => {
  const { status } = req.body;
  const inquiry = await prisma.inquiry.update({
    where: { id: req.params.id },
    data: { status },
  });
  res.json(inquiry);
});

export default router;
