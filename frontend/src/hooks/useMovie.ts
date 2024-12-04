import { useQuery, gql } from "@apollo/client";
import { Movie } from "@/lib/types";
import useIMDBStore from "@/lib/store/IMDBStore";

const GET_MOVIE = gql`
  query GetMovie($id: Int!) {
    movie(id: $id) {
      id
      title
      releaseYear
      duration
      posterUrl
      plot
      imdbRating
      country {
        id
        name
      }
      movieActors {
        movieId
        actorId
        actor {
          id
          fullname
        }
      }
      movieGenres {
        movieId
        genreId
        genre {
          id
          name
        }
      }

      WatchlistEntry {
        movieId
      }
    }
  }
`;

interface GetMovieData {
  movie:
    | (Movie & {
        country: {
          id: number;
          name: string;
        };
        movieActors: {
          movieId: number;
          actorId: number;
          actor: {
            id: number;
            fullname: string;
          };
        }[];
        movieGenres: {
          movieId: number;
          genreId: number;
          genre: {
            id: number;
            name: string;
          };
        }[];

        WatchlistEntry: { movieId: number }[];
      })
    | null;
}

/**
 * Hook to fetch a movie.
 * @param id The id of the movie to be fetched.
 * @returns The movie data, loading state, and any error encountered.
 */
export const useMovie = (id: number) => {
  const { userInfo } = useIMDBStore();
  const { data, loading, error } = useQuery<GetMovieData, { id: number }>(
    GET_MOVIE,
    {
      variables: { id },
      context: {
        headers: {
          Authorization: userInfo.token ? `Bearer ${userInfo.token}` : "",
        },
      },
    },
  );

  return {
    movie: data?.movie || null,
    loading,
    error,
  };
};
