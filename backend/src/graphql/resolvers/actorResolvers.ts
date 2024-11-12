import { PrismaClient, Prisma } from '@prisma/client';

interface Context {
  prisma: PrismaClient;
}

export const actorResolvers = {
  Query: {
    actors: async (
      _: unknown,
      args: { search?: string; limit?: number },
      context: Context
    ) => {
      const { prisma } = context;
      const { search, limit } = args;

      const where: Prisma.ActorWhereInput = search
        ? {
            fullname: {
              contains: search,
              mode: 'insensitive',
            },
          }
        : {};

      return prisma.actor.findMany({
        where,
        take: limit,
      });
    },
    actor: async (_: unknown, args: { id: number }, context: Context) => {
      const { prisma } = context;
      return prisma.actor.findUnique({ where: { id: args.id } });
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
