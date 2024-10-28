import { PrismaClient } from '@prisma/client';

interface Context {
  prisma: PrismaClient;
}

export const actorResolvers = {
  Query: {
    actors: async (_: unknown, __: unknown, context: Context) => {
      const { prisma } = context;
      return prisma.actor.findMany();
    },
    actor: async (_: unknown, args: { id: number }, context: Context) => {
      const { prisma } = context;
      return prisma.actor.findUnique({ where: { id: args.id } });
    },
  },
  Actor: {
    movieActors: async (
      parent: { id: number },
      __: unknown,
      context: Context
    ) => {
      const { prisma } = context;
      return prisma.movieActor.findMany({
        where: { actorId: parent.id },
      });
    },
  },
};
