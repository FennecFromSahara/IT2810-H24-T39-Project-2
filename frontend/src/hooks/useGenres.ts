import { useQuery, gql } from "@apollo/client";

const GET_GENRES = gql`
  query GetGenres {
    genres {
      id
      name
    }
  }
`;

interface Genre {
  id: string;
  name: string;
}

interface GetGenresData {
  genres: Genre[];
}

export const useGenres = () => {
  const { data, loading, error } = useQuery<GetGenresData>(GET_GENRES);

  return {
    genres: data?.genres || [],
    loading,
    error,
  };
};
