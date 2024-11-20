import { useQuery, gql } from "@apollo/client";

const GET_COUNTRIES = gql`
  query GetCountries {
    countries {
      id
      name
    }
  }
`;

interface Country {
  id: string;
  name: string;
}

interface GetCountriesData {
  countries: Country[];
}

export const useCountries = () => {
  const { data, loading, error } = useQuery<GetCountriesData>(GET_COUNTRIES);

  return {
    countries: data?.countries || [],
    loading,
    error,
  };
};
