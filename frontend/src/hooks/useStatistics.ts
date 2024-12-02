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
