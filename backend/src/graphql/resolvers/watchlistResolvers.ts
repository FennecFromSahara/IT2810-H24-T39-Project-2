import { PrismaClient } from '@prisma/client';

interface Context {
  prisma: PrismaClient;
  username: {
    userid: string;
  } | null;
}

export const watchlistResolvers = {
  Mutation: {
    addMovieToWatchlist: async (
      _: unknown,
      args: {
        data: {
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

        const watchlistEntry = prisma.watchlistEntry.create({
            data: {
                Movie: {
                  connect: { id: args.data.movieId },
                },
                User: {
                  connect: { id: user.id },
                },
              },
        })
        
        return watchlistEntry
      } catch (err) {
        console.error(err);
        throw new Error('Failed to add review');
      }
    },
    removeMovieFromWatchlist: async (
    _: unknown,
    args: {
      data: {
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

      const watchlistEntry = await prisma.watchlistEntry.deleteMany({
        where: {
          userid: user.id,   
          movieid: args.data.movieId,
        },
      });
    
      
      return watchlistEntry
    } catch (err) {
      console.error(err);
      throw new Error('Failed to add review');
    }
  },
}

}

