import { Router } from 'express';
import { prisma } from '../lib/db';

const router = Router();

// GET all testimonials
router.get("/", async (req, res) => {
  const testimonials = await prisma.testimonial.findMany();
  res.json(testimonials);
});

// GET featured testimonials
router.get("/featured", async (req, res) => {
  const testimonials = await prisma.testimonial.findMany({
    where: { featured: true },
  });
  res.json(testimonials);
});

export default router;
