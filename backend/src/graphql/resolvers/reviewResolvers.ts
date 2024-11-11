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
      return prisma.review.findMany({
        where: { movieId: args.movieid },
        include: { user: { select: { username: true } } },
      });
    },
  },
};
