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

// Mutation for Google login
const GOOGLE_LOGIN = gql`
  mutation googleLogin($token: String!) {
    googleLogin(token: $token) {
      token
      user {
        username
      }
    }
  }
`;

export interface PostUserData {
  username: string;
  password: string;
}

/**
 * Hook for user operations.
 * @returns createUser, validateUser, and googleLogin functions.
 */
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

  // Mutation hook for Google login
  const [googleLogin] = useMutation<
    {
      googleLogin: { token: string; user: { username: string; email: string } };
    },
    { token: string }
  >(GOOGLE_LOGIN);

  return {
    createUser,
    validateUser,
    googleLogin,
  };
};
