import { Router } from 'express';
import { prisma } from '../lib/db';

const router = Router();
router.get('/', async (req, res) => {
  const services = await prisma.service.findMany();
  res.json(services);
});

// GET single service
router.get('/:id', async (req, res) => {
  const service = await prisma.service.findUnique({
    where: { id: req.params.id },
  });
  if (!service) return res.status(404).json({ error: 'Not found' });
  res.json(service);
});

export default router;
