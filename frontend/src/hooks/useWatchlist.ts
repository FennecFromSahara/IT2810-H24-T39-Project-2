import { useQuery, useMutation, gql } from "@apollo/client";
import { Movie } from "@/lib/types";
import useIMDBStore from "@/lib/store/IMDBStore";

const GET_WATCHLIST = gql`
  query getWatchlistMovies($page: Int, $limit: Int, $movieId: Int) {
    getWatchlistMovies(page: $page, limit: $limit, movieId: $movieId) {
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
  page?: number;
  limit?: number;
  movieId?: number;
}

interface GetMoviesData {
  getWatchlistMovies: {
    movies: Movie[];
    totalMovies: number;
  };
}

/**
 * Hook to fetch the watchlist movies.
 * @param options The options to filter the movies.
 * @returns The list of movies, total count of movies, loading state, any error encountered and a refetch function.
 */
export const useWatchlist = (options?: UseMoviesOptions) => {
  const { userInfo } = useIMDBStore();

  console.log(!userInfo.username || userInfo.username === "");
  const { data, loading, error, refetch } = useQuery<
    GetMoviesData,
    UseMoviesOptions
  >(GET_WATCHLIST, {
    variables: {
      page: options?.page || 1,
      limit: options?.limit || 10,
      movieId: options?.movieId,
    },
    context: {
      headers: {
        Authorization: userInfo.token ? `Bearer ${userInfo.token}` : "",
      },
    },
    skip: !userInfo.username || userInfo.username === "",
  });

  return {
    movies: data?.getWatchlistMovies.movies || [], // The list of movies
    totalMovies: data?.getWatchlistMovies?.totalMovies || 0, // The total count of movies
    loading,
    error,
    refetch,
  };
};

const ADD_MOVIE_TO_WATCHLIST = gql`
  mutation AddMovieToWatchlist($movieId: Int!) {
    addMovieToWatchlist(data: { movieId: $movieId }) {
      id
    }
  }
`;

/**
 * Hook to add a movie to the watchlist.
 * @returns The function to add a movie to the watchlist, loading state, and any error encountered.
 */
export const useAddToWatchlist = () => {
  const { userInfo } = useIMDBStore();

  const [addMovieToWatchlist, { loading, error }] = useMutation(
    ADD_MOVIE_TO_WATCHLIST,
    {
      context: {
        headers: {
          Authorization: userInfo.token ? `Bearer ${userInfo.token}` : "",
        },
      },
    },
  );

  const addMovie = async (movieId: number) => {
    try {
      await addMovieToWatchlist({ variables: { movieId } });
    } catch (err) {
      console.error("Failed to add movie to watchlist", err);
    }
  };

  return {
    addMovie,
    loading,
    error,
  };
};

// GraphQL mutation for removing a movie
const REMOVE_MOVIE_FROM_WATCHLIST = gql`
  mutation RemoveMovieFromWatchlist($movieId: Int!) {
    removeMovieFromWatchlist(data: { movieId: $movieId }) {
      count
    }
  }
`;

/**
 * Hook to remove a movie from the watchlist.
 * @returns The function to remove a movie from the watchlist, loading state, and any error encountered.
 */
export const useRemoveFromWatchlist = () => {
  const { userInfo } = useIMDBStore();

  const [removeMovieFromWatchlist, { loading, error }] = useMutation(
    REMOVE_MOVIE_FROM_WATCHLIST,
    {
      context: {
        headers: {
          Authorization: userInfo.token ? `Bearer ${userInfo.token}` : "",
        },
      },
    },
  );

  // Function to trigger the mutation
  const removeMovie = async (movieId: number) => {
    try {
      await removeMovieFromWatchlist({ variables: { movieId } });
    } catch (err) {
      console.error("Failed to remove movie from watchlist", err);
    }
  };

  return {
    removeMovie,
    loading,
    error,
  };
};
