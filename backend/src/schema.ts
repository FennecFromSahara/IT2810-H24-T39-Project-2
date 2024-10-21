import { gql } from 'apollo-server-express';

export const typeDefs = gql`
  type Movie {
    id: ID!
    title: String!
    release_year: String!
    duration: Int!
    poster_url: String
    plot: String
    imdb_rating: String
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
  }
`;
