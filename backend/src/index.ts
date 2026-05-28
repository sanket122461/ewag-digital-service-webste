import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import inquiriesRouter from './routes/inquiries';
import servicesRouter from './routes/services';
import portfolioRouter from './routes/portfolio';
import testimonialsRouter from './routes/testimonials';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/inquiries', inquiriesRouter);
app.use('/api/services', servicesRouter);
app.use('/api/portfolio', portfolioRouter);
app.use('/api/testimonials', testimonialsRouter);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
