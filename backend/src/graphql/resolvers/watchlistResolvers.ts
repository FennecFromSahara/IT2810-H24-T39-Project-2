import { PrismaClient } from '@prisma/client';

interface Context {
  prisma: PrismaClient;
  username: {
    userid: string;
  } | null;
}

export const watchlistResolvers = {
  Mutation: {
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
