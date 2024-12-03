import { useQuery, gql } from "@apollo/client";
import { Actor } from "@/lib/types";

const GET_ACTOR = gql`
  query GetActor($id: Int!) {
    actor(id: $id) {
      id
      fullname
      imageurl
      birthdate
      description
      movieActors {
        movie {
          id
          title
          imdbRating
          releaseYear
        }
      }
    }
  }
`;

interface GetActorData {
  actor: Actor & {
    movieActors: {
      movie: {
        id: number;
        title: string;
        imdbRating: string;
        releaseYear: string;
      };
    }[];
  };
}

interface GetActorVars {
  id: number;
}

/**
 * Hook to fetch an actor.
 * @param id The id of the actor to be fetched.
 * @returns The actor data, loading state, and any error encountered.
 */
export const useActor = (id: number) => {
  const { data, loading, error } = useQuery<GetActorData, GetActorVars>(
    GET_ACTOR,
    {
      variables: { id },
      skip: !id,
    },
  );

  return {
    actor: data?.actor,
    loading,
    error,
  };
};
