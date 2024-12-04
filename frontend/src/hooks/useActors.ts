import { useQuery, gql } from "@apollo/client";
import { Actor } from "@/lib/types";

const GET_ACTORS = gql`
  query GetActors(
    $search: String
    $sortBy: String
    $sortOrder: String
    $page: Int
    $limit: Int
    $startYear: Int
    $endYear: Int
    $countryId: Int
  ) {
    actors(
      search: $search
      countryId: $countryId
      sortBy: $sortBy
      sortOrder: $sortOrder
      page: $page
      limit: $limit
      startYear: $startYear
      endYear: $endYear
    ) {
      actors {
        id
        fullname
        imageurl
        birthdate
        description
        Country {
          name
        }
      }
      totalActors
    }
  }
`;

interface UseActorsOptions {
  search?: string;
  limit?: number;
  page?: number;
  startYear?: number;
  endYear?: number;
  countryId?: number | null;
  sortBy?: string;
  sortOrder?: string;
}

interface GetActorsData {
  actors: {
    totalActors: number;
    actors: Actor[];
  };
}

/**
 * Hook to fetch actors based on a set of options.
 * @param options The options to filter the actors.
 * @returns The actors data, total actors, loading state, and any error encountered.
 */
export const useActors = (options?: UseActorsOptions) => {
  const { data, loading, error } = useQuery<GetActorsData, UseActorsOptions>(
    GET_ACTORS,
    {
      variables: {
        search: options?.search || "",
        limit: options?.limit || 12,
        sortBy: options?.sortBy || "fullname",
        sortOrder: options?.sortOrder,
        page: options?.page || 1,
        startYear: options?.startYear,
        endYear: options?.endYear,
        countryId: Number(options?.countryId) || null,
      },
      skip: !options?.search && !options?.limit,
    },
  );

  return {
    actors: data?.actors.actors || [],
    total: data?.actors.totalActors || 0,
    loading,
    error,
  };
};
