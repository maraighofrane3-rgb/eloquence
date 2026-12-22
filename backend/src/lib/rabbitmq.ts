// backend/src/lib/rabbitmq.ts
import amqp from 'amqplib';

let connection: amqp.ChannelModel | null = null;
let channel: amqp.Channel | null = null;

export async function getRabbitChannel(): Promise<amqp.Channel> {
  if (channel) return channel;

  const url = process.env.RABBITMQ_URL || 'amqp://guest:guest@localhost:5672';
  connection = await amqp.connect(url);
  channel = await connection.createChannel();
  
  // Ensure the queue exists before publishing
  await channel.assertQueue('analysis_queue', { durable: true });
  console.log('RabbitMQ channel established.');
  
  return channel;
}