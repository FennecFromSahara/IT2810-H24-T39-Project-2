import { useQuery, gql } from "@apollo/client";
import { Movie } from "@/lib/types";

const GET_MOVIES = gql`
  query GetMovies(
    $search: String
    $sortBy: String
    $sortOrder: String
    $page: Int
    $limit: Int
  ) {
    movies(
      search: $search
      sortBy: $sortBy
      sortOrder: $sortOrder
      page: $page
      limit: $limit
    ) {
      id
      title
      releaseYear
      duration
      posterUrl
      plot
      imdbRating
    }
  }
`;

interface UseMoviesOptions {
  search?: string;
  sortBy?: string;
  sortOrder?: string;
  page?: number;
  limit?: number;
}

interface GetMoviesData {
  movies: Movie[];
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
      },
    },
  );

  return {
    movies: data?.movies || [],
    loading,
    error,
  };
};
