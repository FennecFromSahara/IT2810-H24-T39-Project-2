import { gql, useMutation, useLazyQuery } from "@apollo/client";

// Mutation for creating user
const CREATE_USER = gql`
  mutation createUser($username: String!, $password: String) {
    createUser(data: { username: $username, password: $password }) {
      username
      password
    }
  }
`;

// Query for validating user
const VALIDATE_USER = gql`
  query validateUser($username: String!, $password: String) {
    validateUser(username: $username, password: $password) {
      username
      password
    }
  }
`;

export interface PostUserData {
  username: string;
  password: string;
}

export const useUser = () => {
  // Mutation hook for creating user
  const [createUser] = useMutation<{ createUser: PostUserData }, PostUserData>(
    CREATE_USER,
  );

  // Lazy query hook for validating user
  const [validateUser] = useLazyQuery<
    { validateUser: PostUserData },
    PostUserData
  >(VALIDATE_USER);

  return {
    createUser,
    validateUser,
  };
};
