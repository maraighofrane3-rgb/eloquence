// backend/src/server.ts
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { authRoutes } from './routes/auth.routes';
import { profileRoutes } from './routes/profile.routes';

import { topicRoutes } from './routes/topic.routes';
import { sessionRoutes } from './routes/session.routes';


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/profile', profileRoutes);

app.use('/topics', topicRoutes);
app.use('/sessions', sessionRoutes);
// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Eloquence Backend running on http://0.0.0.0:${PORT}`);
});