import { useQuery, gql } from "@apollo/client";
import { Movie } from "@/lib/types";

const GET_MOVIES = gql`
  query GetMovies(
    $search: String
    $sortBy: String
    $sortOrder: String
    $page: Int
    $limit: Int
    $genres: [String]
    $startYear: Int
    $endYear: Int
  ) {
    movies(
      search: $search
      sortBy: $sortBy
      sortOrder: $sortOrder
      page: $page
      limit: $limit
      genres: $genres
      startYear: $startYear
      endYear: $endYear
    ) {
      movies {
        id
        title
        releaseYear
        duration
        posterUrl
        plot
        imdbRating
      }
      totalMovies
    }
  }
`;

interface UseMoviesOptions {
  search?: string;
  sortBy?: string;
  sortOrder?: string;
  page?: number;
  limit?: number;
  genres?: string[];
  startYear?: number;
  endYear?: number;
  skip?: boolean;
}

interface GetMoviesData {
  movies: {
    movies: Movie[];
    totalMovies: number;
  };
}

/**
 * Hook to fetch movies based on a set of options.
 * @param options The options to filter the movies.
 * @returns The movies data, total movies, loading state, and any error encountered.
 */
export const useMovies = (options?: UseMoviesOptions) => {
  const { data, loading, error } = useQuery<GetMoviesData, UseMoviesOptions>(
    GET_MOVIES,
    {
      variables: {
        search: options?.search || "",
        sortBy: options?.sortBy || "title",
        sortOrder: options?.sortOrder || "asc",
        page: options?.page || 1,
        limit: options?.limit || 10,
        genres: options?.genres || [],
        startYear: options?.startYear || 0,
        endYear: options?.endYear || 0,
      },
      skip: !options?.search && !options?.limit,
    },
  );

  return {
    movies: data?.movies.movies || [], // The list of movies
    totalMovies: data?.movies.totalMovies || 0, // The total count of movies
    loading,
    error,
  };
};
