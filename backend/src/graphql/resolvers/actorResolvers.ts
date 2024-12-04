import { PrismaClient, Prisma } from '@prisma/client';

interface Context {
  prisma: PrismaClient;
}

export const actorResolvers = {
  Query: {
    /**
     * Fetches a list of actors with optional filtering, sorting, and pagination.
     *
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param args - Arguments for filtering, sorting, and pagination.
     * @param args.search - Search term for actor full name (case-insensitive).
     * @param args.limit - Number of items per page (default: 12).
     * @param args.page - Page number for pagination (default: 1).
     * @param args.startYear - Filter actors born after this year.
     * @param args.endYear - Filter actors born before this year.
     * @param args.countryId - Filter actors by country ID.
     * @param args.sortBy - Field to sort by (default: `fullname` or `moviecount`).
     * @param args.sortOrder - Sort order (`asc` or `desc`, default: `asc`).
     * @param context - Context containing Prisma client.
     * @returns An object containing the actors list and the total count of matched actors.
     * @throws If an error occurs while fetching actors from the database.
     */
    actors: async (
      _: unknown,
      args: {
        search?: string;
        limit?: number;
        page?: number;
        startYear?: number;
        endYear?: number;
        countryId?: number;
        sortBy?: keyof Prisma.ActorOrderByWithRelationInput | 'moviecount';
        sortOrder?: Prisma.SortOrder;
      },
      context: Context
    ) => {
      const { prisma } = context;
      const {
        search,
        limit = 12,
        page = 1,
        startYear,
        endYear,
        countryId,
        sortBy = 'fullname',
        sortOrder = 'asc',
      } = args;

      try {
        const skip = (page - 1) * limit;

        const totalActors = await prisma.actor.count({
          where: {
            AND: [
              search
                ? { fullname: { contains: search, mode: 'insensitive' } }
                : {},
              startYear
                ? { birthdate: { gte: new Date(`${startYear}-01-01`) } }
                : {},
              endYear
                ? { birthdate: { lte: new Date(`${endYear}-12-31`) } }
                : {},
              countryId ? { countryid: countryId } : {},
            ],
          },
        });

        const actors = await prisma.actor.findMany({
          where: {
            AND: [
              search
                ? { fullname: { contains: search, mode: 'insensitive' } }
                : {},
              startYear
                ? { birthdate: { gte: new Date(`${startYear}-01-01`) } }
                : {},
              endYear
                ? { birthdate: { lte: new Date(`${endYear}-12-31`) } }
                : {},
              countryId ? { countryid: countryId } : {},
            ],
          },
          include: {
            Country: {
              select: { name: true },
            },
            _count: {
              select: { movieActors: true },
            },
          },
          skip: skip,
          take: limit,
          orderBy:
            sortBy === 'moviecount'
              ? {
                  movieActors: { _count: sortOrder },
                }
              : {
                  [sortBy]: sortOrder,
                },
        });

        return {
          totalActors,
          actors,
        };
      } catch (err) {
        console.error(err);
        throw new Error('Failed to fetch actors.');
      }
    },

    /**
     * Fetches a single actor by their ID with detailed information.
     *
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param args - Arguments containing the actor ID.
     * @param args.id - ID of the actor to fetch.
     * @param context - Context containing Prisma client.
     * @returns The actor object with detailed information including country and movie appearances.
     * @throws If an error occurs while fetching the actor from the database.
     */
    actor: async (_: unknown, args: { id: number }, context: Context) => {
      const { prisma } = context;
      try {
        const actor = await prisma.actor.findUnique({
          where: { id: args.id },
          include: {
            Country: true,
            movieActors: {
              include: {
                movie: true,
              },
            },
          },
        });

        if (!actor) {
          throw new Error(`Actor with ID ${args.id} not found.`);
        }

        return actor;
      } catch (err) {
        console.error(err);
        throw new Error('Failed to fetch actor.');
      }
    },
  },

  Actor: {
    /**
     * Fetches the movies that the actor has appeared in.
     *
     * @param parent - The actor object that contains the actor's ID.
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param context - Context containing Prisma client.
     * @returns A list of movie actors that includes the movie details.
     * @throws If fetching the movie actors fails.
     */
    movieActors: async (
      parent: { id: number },
      _: unknown,
      context: Context
    ) => {
      const { prisma } = context;
      try {
        return await prisma.movieActor.findMany({
          where: { actorId: parent.id },
        });
      } catch (err) {
        console.error(err);
        throw new Error('Failed to fetch movie actors.');
      }
    },

    /**
     * Fetches the country associated with the actor.
     *
     * @param parent - The actor object containing the country ID.
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param context - Context containing Prisma client.
     * @returns The country object or null if no country is set.
     * @throws If fetching the country fails.
     */
    Country: async (
      parent: { countryid?: number },
      _: unknown,
      context: Context
    ) => {
      const { prisma } = context;
      if (!parent.countryid) return null;

      try {
        return await prisma.country.findUnique({
          where: { id: parent.countryid },
        });
      } catch (err) {
        console.error(err);
        throw new Error('Failed to fetch country');
      }
    },
  },
};
