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
    /**
     * Creates a new user with or without a password.
     *
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param args - Arguments containing the user data.
     * @param args.data - Data required to create the user.
     * @param args.data.username - Username of the new user.
     * @param args.data.password - Optional password for the user.
     * @param context - Context containing Prisma client.
     * @returns The created user with a generated token.
     * @throws If the username already exists or the operation fails.
     */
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

    /**
     * Handles Google login and returns a token along with user data.
     *
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param args - Arguments containing the Google authentication token.
     * @param args.token - The Google authentication token.
     * @param context - Context containing Prisma client.
     * @returns An object containing the app token and user data.
     * @throws If the Google token is invalid or user creation fails.
     */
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
    /**
     * Validates user credentials and returns the user with a generated token.
     *
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param args - Arguments containing the username and optional password.
     * @param args.username - The username of the user to validate.
     * @param args.password - Optional password for validation.
     * @param context - Context containing Prisma client.
     * @returns The validated user with a generated token.
     * @throws If the user is not found or the password is invalid.
     */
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

    /**
     * Retrieves user statistics such as total reviews, watchlist count, and average rating.
     *
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param args - Arguments containing the username.
     * @param args.username - The username of the user to fetch statistics for.
     * @param context - Context containing Prisma client.
     * @returns An object containing user statistics (total reviews, watchlist count, average rating).
     * @throws If the user is not found.
     */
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
