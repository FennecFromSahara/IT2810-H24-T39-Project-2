import { PrismaClient } from '@prisma/client';

interface Context {
  prisma: PrismaClient;
}

/**
 * Fetches all genres from the database.
 *
 * @param  _ - Unused parent argument in GraphQL resolvers.
 * @param  __ - Placeholder for the unused GraphQL arguments..
 * @param context - The context object containing the Prisma client.
 *
 * @returns A promise resolving to an array of genre objects.
 *
 * @throws Throws an error if fetching genres from the database fails.
 */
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
