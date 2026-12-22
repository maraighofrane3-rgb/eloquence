// backend/src/seed.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const topics = [
  { title: 'The impact of social media on youth', category: 'SOCIETY' },
  { title: 'Is remote work the future?', category: 'BUSINESS' },
  { title: 'The importance of learning a second language', category: 'EDUCATION' },
  { title: 'Should space exploration be privatized?', category: 'SCIENCE' },
  { title: 'The role of AI in modern healthcare', category: 'TECHNOLOGY' },
];

async function main() {
  console.log('Seeding topics...');
  for (const t of topics) {
    await (prisma as any).topic.upsert({
      where: { title: t.title },
      update: {},
      create: t,
    });
  }
  console.log('Seeding complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });