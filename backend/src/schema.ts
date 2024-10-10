import { gql } from 'apollo-server-express';

export const typeDefs = gql`
  type Movie {
    id: ID!
    title: String!
    rating: Float!
    posterUrl: String!
    releaseDate: String!
    duration: String!
    description: String!
  }

  type Query {
    movies(
      search: String
      sortBy: String
      sortOrder: String
      page: Int
      limit: Int
    ): [Movie!]!
    movie(id: ID!): Movie
  }

  type Mutation {
    addMovie(
      title: String!
      rating: Float!
      posterUrl: String!
      releaseDate: String!
      duration: String!
      description: String!
    ): Movie!
    # Add more mutations as needed (e.g., addReview, addRating)
  }
`;
