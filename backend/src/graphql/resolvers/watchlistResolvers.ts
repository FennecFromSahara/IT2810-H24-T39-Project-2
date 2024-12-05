import { PrismaClient } from '@prisma/client';

interface Context {
  prisma: PrismaClient;
  username: {
    userid: string;
  } | null;
}

export const watchlistResolvers = {
  Mutation: {
    /**
     * Adds a movie to the authenticated user's watchlist.
     *
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param args - Arguments containing data for the watchlist entry.
     * @param args.data - Data required to add a movie to the watchlist.
     * @param args.data.movieId - The ID of the movie to add to the watchlist.
     * @param context - Context containing Prisma client and authenticated user info.
     * @returns The newly created watchlist entry.
     * @throws If the user is not authenticated or the operation fails.
     */
    addMovieToWatchlist: async (
      _: unknown,
      args: {
        data: {
          movieId: number;
        };
      },
      context: Context
    ) => {
      const { prisma, username } = context;

      if (!username) {
        throw new Error('User not authenticated');
      }

      try {
        const user = await prisma.user.findUnique({
          where: { username: username.userid },
        });

        if (!user) {
          throw new Error('User not found');
        }

        const watchlistEntry = prisma.watchlistEntry.create({
          data: {
            Movie: {
              connect: { id: args.data.movieId },
            },
            User: {
              connect: { id: user.id },
            },
          },
        });

        return watchlistEntry;
      } catch (err) {
        console.error(err);
        throw new Error('Failed to add movie to watchlist');
      }
    },
    /**
     * Removes a movie from the authenticated user's watchlist.
     *
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param args - Arguments containing data for the watchlist removal.
     * @param args.data - Data required to remove a movie from the watchlist.
     * @param args.data.movieId - The ID of the movie to remove from the watchlist.
     * @param context - Context containing Prisma client and authenticated user info.
     * @returns The result of the delete operation (number of rows affected).
     * @throws If the user is not authenticated or the operation fails.
     */
    removeMovieFromWatchlist: async (
      _: unknown,
      args: {
        data: {
          movieId: number;
        };
      },
      context: Context
    ) => {
      const { prisma, username } = context;

      if (!username) {
        throw new Error('User not authenticated');
      }

      try {
        const user = await prisma.user.findUnique({
          where: { username: username.userid },
        });

        if (!user) {
          throw new Error('User not found');
        }

        const watchlistEntry = await prisma.watchlistEntry.deleteMany({
          where: {
            userId: user.id,
            movieId: args.data.movieId,
          },
        });

        return watchlistEntry;
      } catch (err) {
        console.error(err);
        throw new Error('Failed to add review');
      }
    },
  },
  Query: {
    /**
     * Retrieves movies from the authenticated user's watchlist.
     *
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param args - Arguments for pagination and optional filtering by movie ID.
     * @param args.page - Page number for pagination.
     * @param args.limit - Number of entries per page.
     * @param args.movieId - Optional ID of a specific movie to filter by.
     * @param context - Context containing Prisma client and authenticated user info.
     * @returns An object containing the list of movies and the total count of movies in the watchlist.
     * @throws If the user is not authenticated or the operation fails.
     */
    getWatchlistMovies: async (
      _: unknown,
      args: {
        page?: number;
        limit?: number;
        movieId?: number;
      },
      context: Context
    ) => {
      const { prisma, username } = context;
      const { page = 1, limit = 10, movieId = null } = args;

      // Fetch the movies with pagination and sorting
      if (!username) {
        throw new Error('User not authenticated');
      }

      try {
        const user = await prisma.user.findUnique({
          where: { username: username.userid },
        });

        if (!user) {
          throw new Error('User not found');
        }

        const skip = (page - 1) * limit;

        // Get movies in watchlist
        const movies = await prisma.watchlistEntry
          .findMany({
            where: {
              AND: {
                userId: user.id,
                movieId: movieId ? movieId : undefined,
              },
            },
            include: {
              Movie: true,
            },
            skip: skip,
            take: limit,
          })
          .then((m) => m.map((x) => x.Movie));

        // Get number of movies in watchlist
        const totalMovies = await prisma.watchlistEntry.count({
          where: {
            userId: user.id,
          },
        });

        // Return both the movies and the total count
        return {
          movies,
          totalMovies,
        };
      } catch (err) {
        console.error(err);
        throw new Error('Failed to fetch movies from database');
      }
    },
  },
};
