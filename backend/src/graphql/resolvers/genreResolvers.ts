import { PrismaClient } from '@prisma/client';

interface Context {
  prisma: PrismaClient;
}

export const genreResolvers = {
  Query: {
    genres: async (_: unknown, __: unknown, context: Context) => {
      const { prisma } = context;
      try {
        const genres = await prisma.genre.findMany();
        return genres;
      } catch (err) {
        console.error(err);
        throw new Error('Failed to fetch genres from database');
      }
    },
  },
};
