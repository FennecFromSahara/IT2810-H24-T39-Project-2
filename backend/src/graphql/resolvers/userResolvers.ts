import { PrismaClient, User } from '@prisma/client';
import process from 'process';
import { hash, compare, genSalt } from 'bcrypt';
import { createAccessToken } from '../../authentication/jwtutils';
import { OAuth2Client } from 'google-auth-library';

interface Context {
  prisma: PrismaClient;
}

// Google OAuth2 client
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const userResolvers = {
  Mutation: {
    createUser: async (
      _: unknown,
      args: {
        data: {
          username: string;
          password?: string;
        };
      },
      context: Context
    ) => {
      const { prisma } = context;

      const userInDB = await prisma.user.findUnique({
        where: { username: args.data.username },
      });

      if (userInDB) {
        throw new Error('User already exists');
      }

      if (args.data.password == null || args.data.password.length == 0) {
        const user = await prisma.user.create({
          data: {
            username: args.data.username,
            password: null,
          },
        });

        user.password = createAccessToken(user.username.toString());
        return user;
      } else {
        const hashedPassword =
          args.data.password != undefined
            ? await hash(args.data.password, await genSalt(12))
            : null;

        const user = await prisma.user.create({
          data: {
            username: args.data.username,
            password: hashedPassword,
          },
        });

        user.password = createAccessToken(user.username.toString());
        return user;
      }
    },

    // Google Login Mutation Resolver
    googleLogin: async (
      _: unknown,
      args: { token: string },
      context: Context
    ): Promise<{ token: string; user: User }> => {
      const { prisma } = context;
      const { token } = args;

      try {
        // Verify the Google token
        const ticket = await client.verifyIdToken({
          idToken: token,
          audience: process.env.GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();

        if (!payload) {
          throw new Error('Invalid Google token payload');
        }

        const { name } = payload;

        if (!name) {
          throw new Error('name not available in Google token');
        }

        // Check if user exists based on name
        let user = await prisma.user.findUnique({
          where: { username: name },
        });

        if (!user) {
          // If user doesn't exist, create a new user
          user = await prisma.user.create({
            data: {
              username: name,
              password: null,
            },
          });
        }

        // Generate your application's token
        const appToken = createAccessToken(user.username.toString());

        return {
          token: appToken,
          user,
        };
      } catch (error) {
        console.error('Google Login Error:', error);
        throw new Error('Google authentication failed');
      }
    },
  },

  Query: {
    validateUser: async (
      _: unknown,
      args: { username: string; password?: string },
      context: Context
    ) => {
      const { prisma } = context;
      const user = await prisma.user.findUnique({
        where: { username: args.username },
      });

      if (!user) {
        throw new Error('User not found');
      }

      if (user.password == null) {
        user.password = createAccessToken(user.username.toString());
        return user;
      }

      if (args.password == null) {
        throw new Error('Password required');
      }

      const checkPassword = await compare(args.password, user.password);

      if (!checkPassword) {
        throw new Error('Invalid password');
      }

      user.password = createAccessToken(user.username.toString());
      return user;
    },

    userStatistics: async (
      _: unknown,
      args: { username: string },
      context: Context
    ) => {
      const { prisma } = context;

      // Get user ID
      const user = await prisma.user.findUnique({
        where: { username: args.username },
      });

      if (!user) {
        throw new Error('User not found');
      }

      // Get number of reviews
      const totalReviews = await prisma.review.count({
        where: { userId: user.id },
      });

      // Get number of movies in watchlist
      const watchlistCount = await prisma.watchlistEntry.count({
        where: { userId: user.id },
      });

      // Get average rating
      const averageRating = await prisma.review.aggregate({
        where: { userId: user.id },
        _avg: { rating: true },
      });

      return {
        totalReviews,
        watchlistCount,
        averageRating: averageRating._avg.rating,
      };
    },
  },
};
