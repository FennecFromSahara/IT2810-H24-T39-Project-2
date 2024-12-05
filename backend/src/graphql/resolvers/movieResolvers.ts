import { PrismaClient, Prisma } from '@prisma/client';

interface Context {
  prisma: PrismaClient;
  username: {
    userid: string;
  } | null;
}

export const movieResolvers = {
  Query: {
    /**
     * Fetches a list of movies with optional filtering, sorting, and pagination.
     *
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param args - Arguments for filtering, sorting, and pagination.
     * @param args.search - Search term for movie titles (case-insensitive).
     * @param args.sortBy - Field to sort by (default: `title`).
     * @param args.sortOrder - Sort order (`asc` or `desc`, default: `asc`).
     * @param args.page - Page number for pagination.
     * @param args.limit - Number of items per page.
     * @param args.genres - Array of genre names to filter by.
     * @param args.startYear - Filter movies released after this year.
     * @param args.endYear - Filter movies released before this year.
     * @param context - Context containing Prisma client and user information.
     * @returns An object containing movies and the total count of matched movies.
     * @throws If an error occurs while fetching movies from the database.
     */
    movies: async (
      _: unknown,
      args: {
        search?: string;
        sortBy?: keyof Prisma.MovieOrderByWithRelationInput;
        sortOrder?: Prisma.SortOrder;
        page?: number;
        limit?: number;
        genres?: string[];
        startYear?: number;
        endYear?: number;
      },
      context: Context
    ) => {
      const { prisma } = context;
      const {
        search,
        sortBy = 'title',
        sortOrder = 'asc',
        page = 1,
        limit = 10,
        genres,
        startYear,
        endYear,
      } = args;

      const skip = (page - 1) * limit;

      // Convert startYear and endYear to Date objects if they are provided
      const startDate = startYear
        ? new Date(`${startYear}-01-01T00:00:00.000Z`)
        : undefined;
      const endDate = endYear
        ? new Date(`${endYear}-12-31T23:59:59.999Z`)
        : undefined;

      try {
        // Fetch the total count of movies matching the filters
        const totalMovies = await prisma.movie.count({
          where: {
            AND: [
              search
                ? {
                    title: {
                      contains: search,
                      mode: 'insensitive',
                    },
                  }
                : {},
              genres && genres.length > 0
                ? {
                    AND: genres.map((genre) => ({
                      movieGenres: {
                        some: {
                          genre: {
                            name: {
                              equals: genre,
                              mode: 'insensitive',
                            },
                          },
                        },
                      },
                    })),
                  }
                : {},
              startDate
                ? {
                    releaseYear: {
                      gte: startDate,
                    },
                  }
                : {},
              endDate
                ? {
                    releaseYear: {
                      lte: endDate,
                    },
                  }
                : {},
            ],
          },
        });

        // Fetch the movies with pagination and sorting
        const movies = await prisma.movie.findMany({
          where: {
            AND: [
              search
                ? {
                    title: {
                      contains: search,
                      mode: 'insensitive',
                    },
                  }
                : {},
              genres && genres.length > 0
                ? {
                    AND: genres.map((genre) => ({
                      movieGenres: {
                        some: {
                          genre: {
                            name: {
                              equals: genre,
                              mode: 'insensitive',
                            },
                          },
                        },
                      },
                    })),
                  }
                : {},
              startDate
                ? {
                    releaseYear: {
                      gte: startDate,
                    },
                  }
                : {},
              endDate
                ? {
                    releaseYear: {
                      lte: endDate,
                    },
                  }
                : {},
            ],
          },
          orderBy: {
            [sortBy]: sortOrder,
          },
          skip,
          take: limit,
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

    /**
     * Fetches a single movie by its ID with detailed information.
     *
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param args - Arguments containing the movie ID.
     * @param args.id - ID of the movie to fetch.
     * @param context - Context containing Prisma client and user information.
     * @returns The movie object with detailed information.
     * @throws If an error occurs while fetching the movie from the database.
     */
    movie: async (_: unknown, args: { id: number }, context: Context) => {
      const { prisma, username } = context;
      try {
        const user = username
          ? await prisma.user.findUnique({
              where: { username: username.userid },
            })
          : null;

        const movie = await prisma.movie.findUnique({
          where: { id: args.id },
          include: {
            country: true,
            movieActors: {
              include: {
                actor: true,
              },
            },
            movieGenres: {
              include: {
                genre: true,
              },
            },
            reviews: {
              include: {
                user: {
                  select: {
                    username: true,
                  },
                },
              },
            },
            WatchlistEntry: {
              where: {
                userId: user?.id,
              },
            },
          },
        });

        if (movie && user == null) {
          movie.WatchlistEntry = [];
        }
        return movie;
      } catch (err) {
        console.error(err);
        throw new Error('Failed to fetch movie');
      }
    },
  },

  Mutation: {
    /**
     * Adds a new movie to the database.
     *
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param args - Data required to create a new movie.
     * @param context - Context containing Prisma client.
     * @returns The newly created movie object.
     * @throws If an error occurs while adding the movie to the database.
     */
    addMovie: async (
      _: unknown,
      args: Prisma.MovieCreateInput,
      context: Context
    ) => {
      const { prisma } = context;
      try {
        const movie = await prisma.movie.create({
          data: args,
        });
        return movie;
      } catch (err) {
        console.error(err);
        throw new Error('Failed to add movie');
      }
    },
  },
};
