import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient();

prisma
  .$connect()
  .then(() => console.log('Connected to the database via Prisma'))
  .catch((err) => console.error('Prisma connection error', err));
