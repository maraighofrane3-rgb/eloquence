// backend/src/routes/session.routes.ts
import { Router, Response } from 'express';
import { z } from 'zod';
import { authMiddleware, AuthRequest } from '../middleware/auth.middleware';
import { prisma } from '../lib/prisma';

export const sessionRoutes = Router();

// Validation schema for creating a session
const createSessionSchema = z.object({
  sessionType: z.enum(['ARTICULATION', 'LANGUAGE_PRACTICE', 'PRESENTATION']),
  title: z.string().optional(),
  topicId: z.string().uuid().optional(),
  durationSeconds: z.number().int().positive(),
});

// POST /sessions (Protected)
sessionRoutes.post('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const { sessionType, title, topicId, durationSeconds } = createSessionSchema.parse(req.body);

    const session = await (prisma as any).speakingSession.create({
      data: {
        userId: req.userId!,
        sessionType,
        title,
        topicId,
        durationSeconds,
        status: 'CREATED',
        startedAt: new Date(),
      },
    });

    res.status(201).json(session);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: error.issues });
    }
    console.error('Create session error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /sessions (Protected - List user's sessions)
sessionRoutes.get('/', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const sessions = await (prisma as any).speakingSession.findMany({
      where: { userId: req.userId },
      orderBy: { createdAt: 'desc' },
      include: { topic: true },
    });

    res.json(sessions);
  } catch (error) {
    console.error('Get sessions error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});