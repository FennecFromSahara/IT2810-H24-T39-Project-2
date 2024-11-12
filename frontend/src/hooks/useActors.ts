import { useQuery, gql } from "@apollo/client";
import { Actor } from "@/lib/types";

const GET_ACTORS = gql`
  query GetActors($search: String, $limit: Int) {
    actors(search: $search, limit: $limit) {
      id
      fullname
      imageurl
      birthdate
      description
    }
  }
`;

interface UseActorsOptions {
  search?: string;
  limit?: number;
}

interface GetActorsData {
  actors: Actor[];
}

export const useActors = (options?: UseActorsOptions) => {
  const { data, loading, error } = useQuery<GetActorsData, UseActorsOptions>(
    GET_ACTORS,
    {
      variables: {
        search: options?.search || "",
        limit: options?.limit || 10,
      },
      skip: !options?.search && !options?.limit,
    },
  );

  return {
    actors: data?.actors || [],
    loading,
    error,
  };
};
