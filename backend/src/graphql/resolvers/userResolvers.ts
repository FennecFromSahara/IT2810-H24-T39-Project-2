import { PrismaClient } from '@prisma/client';
import { hash, compare, genSalt } from 'bcrypt';
import { createAccessToken } from '../../authentication/jwtutils';

interface Context {
  prisma: PrismaClient;
}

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

      const userinDB = await prisma.user.findUnique({
        where: { username: args.data.username },
      });

      if (userinDB) {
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
  },
};
