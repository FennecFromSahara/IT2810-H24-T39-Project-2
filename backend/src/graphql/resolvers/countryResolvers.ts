import { PrismaClient } from '@prisma/client';

interface Context {
  prisma: PrismaClient;
}

export const countryResolvers = {
  Query: {
    countries: async (_: unknown, __: unknown, context: Context) => {
      const { prisma } = context;
      try {
        const countries = await prisma.country.findMany({
          where: {
            Actor: {
              some: {
                countryid: {
                  not: null,
                },
              },
            },
          },
        });
        return countries;
      } catch (err) {
        console.error(err);
        throw new Error('Failed to fetch countries from database');
      }
    },
  },
};
