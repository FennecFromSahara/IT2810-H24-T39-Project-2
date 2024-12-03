import { PrismaClient } from '@prisma/client';

interface Context {
  prisma: PrismaClient;
  username: {
    userid: string;
  } | null;
}

export const reviewResolvers = {
  Mutation: {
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
        const user = await prisma.user.findUnique({
          where: { username: username.userid },
        });

        if (!user) {
          throw new Error('User not found');
        }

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
        throw new Error('Failed to add review');
      }
    },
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
        const user = await prisma.user.findUnique({
          where: { username: username.userid },
        });

        if (!user) {
          throw new Error('User not found');
        }

        const review = await prisma.review.findFirst({
          where: {
            id: args.id,
            userId: user.id,
          },
        });

        if (!review) {
          throw new Error('Review not found');
        }

        await prisma.review.delete({ where: { id: args.id } });
        return true;
      } catch (err) {
        console.error(err);
        throw new Error('Failed to delete review');
      }
    },
  },
  Query: {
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
        throw new Error('Movie ID or username required');
      }
      const totalReviews = prisma.review.count({
        where: {
          AND: [
            args.movieId ? { movieId: args.movieId } : {},
            args.username ? { user: { username: args.username } } : {},
          ],
        },
      });

      const reviews = prisma.review.findMany({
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
    },
  },
};
