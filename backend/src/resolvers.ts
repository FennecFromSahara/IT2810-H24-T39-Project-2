import { IResolvers } from '@graphql-tools/utils';
import { movies } from './data/movies';

export const resolvers: IResolvers = {
  Query: {
    movies: (
      _: unknown,
      args: {
        search?: string;
        sortBy?: string;
        sortOrder?: string;
        page?: number;
        limit?: number;
      }
    ) => {
      let filteredMovies = movies;

      // Search
      if (args.search) {
        const searchLower = args.search.toLowerCase();
        filteredMovies = filteredMovies.filter((movie) =>
          movie.title.toLowerCase().includes(searchLower)
        );
      }

      // Sorting
      if (args.sortBy) {
        filteredMovies = filteredMovies.sort((a, b) => {
          if (
            a[args.sortBy as keyof typeof a] < b[args.sortBy as keyof typeof b]
          ) {
            return args.sortOrder === 'desc' ? 1 : -1;
          }
          if (
            a[args.sortBy as keyof typeof a] > b[args.sortBy as keyof typeof b]
          ) {
            return args.sortOrder === 'desc' ? -1 : 1;
          }
          return 0;
        });
      }

      // Pagination
      const page = args.page || 1;
      const limit = args.limit || 10;
      const start = (page - 1) * limit;
      const end = start + limit;

      return filteredMovies.slice(start, end);
    },
    movie: (_: unknown, args: { id: string }) => {
      return movies.find((movie) => movie.id === Number(args.id));
    },
  },
  Mutation: {
    addMovie: (
      _: unknown,
      args: {
        title: string;
        rating: number;
        posterUrl: string;
        releaseDate: string;
        duration: string;
        description: string;
      }
    ) => {
      const newMovie = {
        id: movies.length + 1,
        ...args,
      };
      movies.push(newMovie);
      return newMovie;
    },
    // Implement additional mutations as needed
  },
};
