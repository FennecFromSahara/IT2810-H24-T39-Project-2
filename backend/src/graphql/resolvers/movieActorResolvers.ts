import { PrismaClient } from '@prisma/client';

interface Context {
  prisma: PrismaClient;
}

export const movieActorResolvers = {
  MovieActor: {
    /**
     * Resolver for fetching the movie associated with a MovieActor entry.
     *
     * @param parent - The parent object containing the `movieId`.
     * @param parent.movieId - The ID of the movie associated with this MovieActor entry.
     * @param __ - Placeholder for the unused GraphQL arguments.
     * @param context - The context containing the Prisma client instance.
     * @returns The movie object associated with the given `movieId`.
     */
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
    /**
     * Resolver for fetching the actor associated with a MovieActor entry.
     *
     * @param parent - The parent object containing the `actorId`.
     * @param parent.actorId - The ID of the actor associated with this MovieActor entry.
     * @param __ - Placeholder for the unused GraphQL arguments.
     * @param context - The context containing the Prisma client instance.
     * @returns The actor object associated with the given `actorId`.
     */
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
