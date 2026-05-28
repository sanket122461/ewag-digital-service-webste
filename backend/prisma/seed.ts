import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.service.deleteMany();
  await prisma.portfolioItem.deleteMany();
  await prisma.testimonial.deleteMany();

  // Seed services
  const services = await prisma.service.createMany({
    data: [
      {
        title: 'Website Development',
        body: 'Premium business sites engineered for speed, trust and conversion.',
        icon: 'Globe',
      },
      {
        title: 'AI Content',
        body: 'AI-assisted copy, creatives and short-form content that actually performs.',
        icon: 'Bot',
      },
      {
        title: 'Automation Systems',
        body: 'WhatsApp auto-replies, follow-ups and workflows that never sleep.',
        icon: 'Zap',
      },
      {
        title: 'Lead Generation',
        body: 'Funnels, forms and capture journeys built to convert visitors into inquiries.',
        icon: 'Target',
      },
    ],
  });

  // Seed portfolio items
  const portfolio = await prisma.portfolioItem.createMany({
    data: [
      {
        category: 'Website',
        title: 'Cliniqa Wellness',
        result: '+312% inquiries in 60 days',
        tools: 'Next.js · WhatsApp API · CRM',
      },
      {
        category: 'Funnel',
        title: 'Estate&Co Launch',
        result: '1,400 qualified leads at ₹18 CPL',
        tools: 'Landing · Meta Ads · Sheets',
      },
      {
        category: 'Automation',
        title: 'MentorX Admissions',
        result: '80% inquiries auto-qualified',
        tools: 'WhatsApp Flow · Zapier',
      },
      {
        category: 'Creative',
        title: 'UrbanBites Campaign',
        result: '5.2× ROAS on launch ads',
        tools: 'AI Content · Reels · Ads',
      },
    ],
  });

  // Seed testimonials
  const testimonials = await prisma.testimonial.createMany({
    data: [
      {
        quote: "EWAG didn't just redesign our site — they rebuilt how we sell.",
        author: 'Co-founder, Real Estate',
        featured: true,
      },
      {
        quote: 'WhatsApp automation alone paid for the project in 3 weeks.',
        author: 'Director, Coaching Institute',
        featured: true,
      },
      {
        quote: 'Inquiries finally feel predictable. The pipeline is full.',
        author: 'Owner, Multi-clinic chain',
        featured: true,
      },
    ],
  });

  console.log('✓ Seeded services:', services.count);
  console.log('✓ Seeded portfolio:', portfolio.count);
  console.log('✓ Seeded testimonials:', testimonials.count);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
