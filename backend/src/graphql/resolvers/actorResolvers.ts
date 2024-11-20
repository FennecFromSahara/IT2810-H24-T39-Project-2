import { PrismaClient, Prisma } from '@prisma/client';

interface Context {
  prisma: PrismaClient;
}

export const actorResolvers = {
  Query: {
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
      const skip = (page - 1) * limit;

      const totalActors = await prisma.actor.count({
        where: {
          AND: [
            search
              ? { fullname: { contains: search, mode: 'insensitive' } }
              : {},
            startYear
              ? { birthdate: { gte: new Date(`${args.startYear}-01-01`) } }
              : {},
            endYear
              ? { birthdate: { lte: new Date(`${args.endYear}-12-31`) } }
              : {},
            countryId ? { countryid: args.countryId } : {},
          ],
        },
      });

      const actors = prisma.actor.findMany({
        where: {
          AND: [
            search
              ? { fullname: { contains: search, mode: 'insensitive' } }
              : {},
            startYear
              ? { birthdate: { gte: new Date(`${args.startYear}-01-01`) } }
              : {},
            endYear
              ? { birthdate: { lte: new Date(`${args.endYear}-12-31`) } }
              : {},
            countryId ? { countryid: args.countryId } : {},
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
    },
    actor: async (_: unknown, args: { id: number }, context: Context) => {
      const { prisma } = context;
      return prisma.actor.findUnique({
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
    },
  },
  Actor: {
    movieActors: async (
      parent: { id: number },
      _: unknown,
      context: Context
    ) => {
      const { prisma } = context;
      return prisma.movieActor.findMany({
        where: { actorId: parent.id },
      });
    },
    Country: async (
      parent: { countryid?: number },
      _: unknown,
      context: Context
    ) => {
      const { prisma } = context;
      if (!parent.countryid) return null;
      return prisma.country.findUnique({
        where: { id: parent.countryid },
      });
    },
  },
};
