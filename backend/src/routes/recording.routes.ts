// backend/src/routes/recording.routes.ts
import { Router, Request, Response } from 'express';
import { authMiddleware, AuthRequest } from '../middleware/auth.middleware';
import { prisma } from '../lib/prisma';
import { minioClient } from '../lib/minio';
import { Readable } from 'stream';
import { getRabbitChannel } from '../lib/rabbitmq';

export const recordingRoutes = Router();
const BUCKET_NAME = 'eloquence-recordings';

// POST /sessions/:id/recordings
recordingRoutes.post('/:id/recordings', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const sessionId = req.params.id;
    const userId = req.userId!;

    // 1. Verify session ownership
    const session = await (prisma as any).speakingSession.findFirst({
      where: { id: sessionId, userId },
    });

    if (!session) {
      return res.status(404).json({ error: 'Session not found or access denied' });
    }

    // 2. Check if audio stream is present
    if (!req.is('application/octet-stream') && !req.headers['content-type']?.includes('audio')) {
       // Fallback for standard multipart or raw binary uploads
    }
    
    // For simplicity in Phase 5, we expect raw binary audio data in the body.
    // In a production app, we would use multer for multipart/form-data.
    const chunks: Buffer[] = [];
    req.on('data', (chunk) => chunks.push(chunk));
    
    await new Promise<void>((resolve, reject) => {
      req.on('end', () => resolve());
      req.on('error', (err) => reject(err));
    });

    const audioBuffer = Buffer.concat(chunks);
    if (audioBuffer.length === 0) {
      return res.status(400).json({ error: 'Empty audio file' });
    }

    // 3. Generate a unique storage key
    const storageKey = `users/${userId}/sessions/${sessionId}/${Date.now()}.webm`;

    // 4. Upload to MinIO
    const stream = new Readable();
    stream.push(audioBuffer);
    stream.push(null);

    await minioClient.putObject(BUCKET_NAME, storageKey, stream, audioBuffer.length, {
      'Content-Type': 'audio/webm',
    });

    // 5. Save metadata to PostgreSQL
    const recording = await (prisma as any).recording.create({
      data: {
        sessionId,
        userId,
        storageKey,
        mimeType: 'audio/webm',
        fileSizeBytes: audioBuffer.length,
        status: 'UPLOADED',
      },
    });

    // 6. Update session status
    await (prisma as any).speakingSession.update({
      where: { id: sessionId },
      data: { status: 'UPLOADED' },
    });

    // 7. Publish job to RabbitMQ
    try {
      const channel = await getRabbitChannel();
      channel.sendToQueue('analysis_queue', Buffer.from(JSON.stringify({
        jobId: recording.id,
        storageKey: recording.storageKey,
        sessionId: sessionId
      })), { persistent: true });

      console.log(`[RabbitMQ] Published analysis job for recording ${recording.id}`);
    } catch (error) {
      console.error('[RabbitMQ] Failed to publish job:', error);
    }

    res.status(201).json(recording);
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});