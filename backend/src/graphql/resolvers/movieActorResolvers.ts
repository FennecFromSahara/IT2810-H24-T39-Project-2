import { PrismaClient } from '@prisma/client';

interface Context {
  prisma: PrismaClient;
}

export const movieActorResolvers = {
  MovieActor: {
    movie: async (
      parent: { movieId: number },
      __: unknown,
      context: Context
    ) => {
      const { prisma } = context;
      return prisma.movie.findUnique({
        where: { id: parent.movieId },
      });
    },
    actor: async (
      parent: { actorId: number },
      __: unknown,
      context: Context
    ) => {
      const { prisma } = context;
      return prisma.actor.findUnique({
        where: { id: parent.actorId },
      });
    },
  },
};
