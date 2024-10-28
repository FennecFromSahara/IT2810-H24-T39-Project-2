import { PrismaClient } from '@prisma/client';

interface Context {
  prisma: PrismaClient;
}

export const reviewResolvers = {
  Mutation: {
    addReview: async (
      _: unknown,
      args: {
        data: {
          rating: number;
          review: string;
          username: string;
          movieId: number;
        };
      },
      context: Context
    ) => {
      console.log('addReview called');
      console.log(args);

      const { prisma } = context;
      try {
        const review = await prisma.review.create({
          data: {
            movie: {
              connect: { id: args.data.movieId },
            },
            rating: args.data.rating,
            review: args.data.review,
            username: args.data.username,
            reviewDate: new Date(),
          },
        });
        console.log(review);
        return review;
      } catch (err) {
        console.error(err);
        throw new Error('Failed to add review');
      }
    },
  },
  Query: {
    reviews: async (
      _: unknown,
      args: { movieid: number },
      context: Context
    ) => {
      const { prisma } = context;
      return prisma.review.findMany({ where: { movieId: args.movieid } });
    },
  },
};
