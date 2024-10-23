import { useQuery, gql } from "@apollo/client";
import { Actor } from "@/lib/types";

const GET_ACTORS = gql`
  query GetActors {
    actors {
      id
      fullname
      movieActors {
        movieId
        movie {
          id
          title
          posterUrl
          imdbRating
          plot
          releaseYear
          duration
        }
        actor {
          id
          fullname
        }
      }
    }
  }
`;

interface GetActorsData {
  actors: Actor[];
}

export const useActors = () => {
  const { data, loading, error } = useQuery<GetActorsData>(GET_ACTORS);

  return {
    actors: data?.actors || [],
    loading,
    error,
  };
};
