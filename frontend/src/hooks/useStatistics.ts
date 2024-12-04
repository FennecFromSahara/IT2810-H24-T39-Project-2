import { useQuery, gql } from "@apollo/client";

const GET_STATISTICS = gql`
  query userStatistics($username: String!) {
    userStatistics(username: $username) {
      watchlistCount
      totalReviews
      averageRating
    }
  }
`;

interface GetStatisticsData {
  userStatistics: {
    watchlistCount: number;
    totalReviews: number;
    averageRating: number;
  };
}

interface GetStatisticsVars {
  username: string;
}

/**
 * Hook to fetch statistics for a user.
 * @param username The username of user to fetch statistics for.
 * @returns The statistics data, loading state, any error encountered and a refetch function.
 */
export const useUserStatistics = (username: string) => {
  const { data, loading, error, refetch } = useQuery<
    GetStatisticsData,
    GetStatisticsVars
  >(GET_STATISTICS, {
    variables: { username },
    skip: !username,
  });

  return {
    data: data?.userStatistics,
    loading,
    error,
    refetch,
  };
};
