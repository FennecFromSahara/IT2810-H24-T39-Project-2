import { PrismaClient } from '@prisma/client';

interface Context {
  prisma: PrismaClient;
  username: {
    userid: string;
  } | null;
}

export const reviewResolvers = {
  Mutation: {
    /**
     * Adds a review for a movie.
     *
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param args - Arguments containing review data.
     * @param args.data - Data required to create a review.
     * @param args.data.rating - Rating for the movie.
     * @param args.data.review - The textual content of the review.
     * @param args.data.userId - The ID of the user writing the review.
     * @param args.data.movieId - The ID of the movie being reviewed.
     * @param context - Context containing Prisma client and authenticated user info.
     * @returns The newly created review object.
     * @throws If the user is not authenticated or the operation fails.
     */
    addReview: async (
      _: unknown,
      args: {
        data: {
          rating: number;
          review: string;
          userId: number;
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
        // Verify that the user exists
        const user = await prisma.user.findUnique({
          where: { username: username.userid },
        });

        if (!user) {
          throw new Error('Authenticated user not found');
        }

        // Create the review
        const review = await prisma.review.create({
          data: {
            movie: {
              connect: { id: args.data.movieId },
            },
            rating: args.data.rating,
            review: args.data.review,
            user: {
              connect: { id: user.id },
            },
            reviewDate: new Date(),
          },
          include: {
            user: { select: { username: true } },
            movie: { select: { title: true, id: true } },
          },
        });

        return review;
      } catch (err) {
        console.error(err);
        throw new Error('Failed to add review.');
      }
    },

    /**
     * Deletes a review by its ID, ensuring it belongs to the authenticated user.
     *
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param args - Arguments containing the review ID.
     * @param args.id - ID of the review to delete.
     * @param context - Context containing Prisma client and authenticated user info.
     * @returns `true` if the review was successfully deleted.
     * @throws If the user is not authenticated, the review is not found, or the operation fails.
     */
    deleteReview: async (
      _: unknown,
      args: { id: number },
      context: Context
    ) => {
      const { prisma, username } = context;

      if (!username) {
        throw new Error('User not authenticated');
      }

      try {
        // Verify that the user exists
        const user = await prisma.user.findUnique({
          where: { username: username.userid },
        });

        if (!user) {
          throw new Error('Authenticated user not found');
        }

        // Check if the review exists and belongs to the user
        const review = await prisma.review.findFirst({
          where: {
            id: args.id,
            userId: user.id,
          },
        });

        if (!review) {
          throw new Error('Review not found or does not belong to the user');
        }

        // Delete the review
        await prisma.review.delete({ where: { id: args.id } });

        return true;
      } catch (err) {
        console.error(err);
        throw new Error('Failed to delete review');
      }
    },
  },

  Query: {
    /**
     * Fetches reviews for a specific movie or by a specific user.
     *
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param args - Arguments to filter reviews.
     * @param args.movieId - ID of the movie to fetch reviews for.
     * @param args.username - Username of the user to fetch reviews by.
     * @param context - Context containing Prisma client.
     * @returns A list of reviews matching the specified filters.
     * @throws If the movie ID or username is not provided, or if fetching reviews fails.
     */
    reviews: async (
      _: unknown,
      args: {
        movieId: number;
        username?: string;
        page?: number;
        limit?: number;
      },
      context: Context
    ) => {
      const { prisma } = context;
      const page = args.page || 1;
      const limit = args.limit || 5;

      const skip = (page - 1) * limit;

      if (!args.username && !args.movieId) {
        throw new Error('Either movie ID or username is required');
      }

      try {
        // Count the total number of matching reviews
        const totalReviews = await prisma.review.count({
          where: {
            AND: [
              args.movieId ? { movieId: args.movieId } : {},
              args.username ? { user: { username: args.username } } : {},
            ],
          },
        });

        // Fetch the reviews with pagination
        const reviews = await prisma.review.findMany({
          where: {
            AND: [
              args.movieId ? { movieId: args.movieId } : {},
              args.username ? { user: { username: args.username } } : {},
            ],
          },
          skip,
          take: limit,
          include: {
            user: { select: { username: true } },
            movie: { select: { title: true, id: true } },
          },
        });

        return { reviews, totalReviews };
      } catch (err) {
        console.error(err);
        throw new Error('Failed to fetch reviews');
      }
    },
  },
};
