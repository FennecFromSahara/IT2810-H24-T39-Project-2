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
      reviews {
        id
        rating
        review
        reviewDate
        user {
          username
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
        reviews: {
          id: number;
          rating: number;
          review: string | null;
          user: { username: string };
          reviewDate: string;
        }[];
        WatchlistEntry: { movieId: number }[];
      })
    | null;
}

interface UseMovieOptions {
  id: number;
}

export const useMovie = (options: UseMovieOptions) => {
  const { userInfo } = useIMDBStore()
  const { id } = options;
  const { data, loading, error } = useQuery<GetMovieData, UseMovieOptions>(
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
