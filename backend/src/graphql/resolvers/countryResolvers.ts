import { PrismaClient } from '@prisma/client';

interface Context {
  prisma: PrismaClient;
}

export const countryResolvers = {
  Query: {
    /**
     * Fetches a list of countries where actors are associated with.
     * The countries are fetched by checking if any actors are related to the country.
     *
     * @param _ - Unused parent argument in GraphQL resolvers.
     * @param __ - Placeholder for the unused GraphQL arguments.
     * @param context - The context containing the Prisma client instance.
     * @returns A promise that resolves to an array of countries where actors are associated.
     * @throws Throws an error if fetching countries fails.
     */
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
