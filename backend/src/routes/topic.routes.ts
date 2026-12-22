// backend/src/routes/topic.routes.ts
import { Router, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth.middleware';
import { prisma } from '../lib/prisma';

export const topicRoutes = Router();

// Keep route calls compatible if the generated Prisma client is stale or does not expose Topic types.
const topicClient = (prisma as any).topic;

// GET /topics (Protected)
topicRoutes.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const topics = await topicClient.findMany({
      orderBy: { title: 'asc' },
    });
    res.json(topics);
  } catch (error) {
    console.error('Get topics error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /topics/random (Protected)
topicRoutes.get('/random', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const count = await topicClient.count();
    if (count === 0) {
      return res.status(404).json({ error: 'No topics available' });
    }
    
    const randomIndex = Math.floor(Math.random() * count);
    const [topic] = await topicClient.findMany({
      skip: randomIndex,
      take: 1,
    });

    res.json(topic);
  } catch (error) {
    console.error('Get random topic error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});