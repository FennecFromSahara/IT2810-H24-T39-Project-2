import { useQuery, gql } from "@apollo/client";
import { Movie } from "@/lib/types";

const GET_MOVIES = gql`
  query GetMovies(
    $search: String
    $sortBy: String
    $sortOrder: String
    $page: Int
    $limit: Int
    $genre: String
    $startYear: Int
    $endYear: Int
  ) {
    movies(
      search: $search
      sortBy: $sortBy
      sortOrder: $sortOrder
      page: $page
      limit: $limit
      genre: $genre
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
  genre?: string;
  startYear?: number;
  endYear?: number;
}

interface GetMoviesData {
  movies: {
    movies: Movie[];
    totalMovies: number;
  };
}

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
        genre: options?.genre || "",
        startYear: options?.startYear || 0,
        endYear: options?.endYear || 0,
      },
    },
  );

  return {
    movies: data?.movies.movies || [], // The list of movies
    totalMovies: data?.movies.totalMovies || 0, // The total count of movies
    loading,
    error,
  };
};
