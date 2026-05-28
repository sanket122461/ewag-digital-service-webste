import { Router } from 'express';
import { prisma } from '../lib/db';

const router = Router();
router.get('/', async (req, res) => {
  const category = req.query.category as string | undefined;

  const portfolio = await prisma.portfolioItem.findMany({
    where: category ? { category } : {},
  });
  res.json(portfolio);
});

// GET single portfolio item
router.get('/:id', async (req, res) => {
  const item = await prisma.portfolioItem.findUnique({
    where: { id: req.params.id },
  });
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

export default router;
