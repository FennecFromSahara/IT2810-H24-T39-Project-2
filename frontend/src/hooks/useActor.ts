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
    }
  }
`;

interface GetActorData {
  actor: Actor;
}

interface GetActorVars {
  id: number;
}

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
