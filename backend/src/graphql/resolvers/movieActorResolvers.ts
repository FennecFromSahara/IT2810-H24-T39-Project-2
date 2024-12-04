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
     * @throws If the movie is not found or an error occurs while fetching the movie.
     */
    movie: async (
      parent: { movieId: number },
      __: unknown,
      context: Context
    ) => {
      const { prisma } = context;
      try {
        const movie = await prisma.movie.findUnique({
          where: { id: parent.movieId },
        });

        if (!movie) {
          throw new Error(`Movie with ID ${parent.movieId} not found.`);
        }

        return movie;
      } catch (err) {
        console.error(err);
        throw new Error('Failed to fetch movie.');
      }
    },

    /**
     * Resolver for fetching the actor associated with a MovieActor entry.
     *
     * @param parent - The parent object containing the `actorId`.
     * @param parent.actorId - The ID of the actor associated with this MovieActor entry.
     * @param __ - Placeholder for the unused GraphQL arguments.
     * @param context - The context containing the Prisma client instance.
     * @returns The actor object associated with the given `actorId`.
     * @throws If the actor is not found or an error occurs while fetching the actor.
     */
    actor: async (
      parent: { actorId: number },
      __: unknown,
      context: Context
    ) => {
      const { prisma } = context;
      try {
        const actor = await prisma.actor.findUnique({
          where: { id: parent.actorId },
        });

        if (!actor) {
          throw new Error(`Actor with ID ${parent.actorId} not found.`);
        }

        return actor;
      } catch (err) {
        console.error(err);
        throw new Error('Failed to fetch actor.');
      }
    },
  },
};
