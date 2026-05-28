# Backend API

Node.js/Express backend with SQLite and Prisma ORM for EWAG digital services website.

## Setup

```bash
cp .env.example .env
npm install
npm run build
```

## Development

```bash
npm run dev
```

Server runs on http://localhost:3000

## API Routes

### Inquiries
- `GET /api/inquiries` — All inquiries (admin)
- `GET /api/inquiries/:id` — Single inquiry
- `POST /api/inquiries` — Create new inquiry
- `PUT /api/inquiries/:id/status` — Update status (new/contacted/converted)

### Services
- `GET /api/services` — All services
- `GET /api/services/:id` — Single service

### Portfolio
- `GET /api/portfolio` — All projects
- `GET /api/portfolio?category=website` — Filter by category
- `GET /api/portfolio/:id` — Single project

### Testimonials
- `GET /api/testimonials` — All testimonials
- `GET /api/testimonials/featured` — Featured testimonials

## Database

SQLite database at `./prisma/dev.db`

To reset:
```bash
rm prisma/dev.db
npx prisma migrate dev
```

To seed sample data, see `prisma/seed.ts`
