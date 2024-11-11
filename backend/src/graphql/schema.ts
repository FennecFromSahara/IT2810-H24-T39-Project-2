import { gql } from 'apollo-server-express';

export const typeDefs = gql`
  scalar DateTime

  type Actor {
    id: Int!
    fullname: String!
    movieActors: [MovieActor!]!
  }

  type Country {
    id: Int!
    name: String!
    movies: [Movie!]!
  }

  type Genre {
    id: Int!
    name: String!
    movieGenres: [MovieGenre!]!
  }

  type Movie {
    id: Int!
    title: String!
    releaseYear: DateTime!
    duration: Int
    posterUrl: String
    plot: String
    imdbRating: String
    countryId: Int
    country: Country
    movieActors: [MovieActor!]!
    movieGenres: [MovieGenre!]!
    reviews: [Review!]!
  }

  type MovieActor {
    movieId: Int!
    actorId: Int!
    actor: Actor!
    movie: Movie!
  }

  type MovieGenre {
    movieId: Int!
    genreId: Int!
    genre: Genre!
    movie: Movie!
  }

  type Review {
    id: Int!
    movieId: Int!
    rating: Int!
    review: String
    username: String!
    reviewDate: DateTime!
    movie: Movie!
  }

  type MovieResponse {
    movies: [Movie!]!
    totalMovies: Int!
  }

  type Query {
    # Existing queries
    movies(
      search: String
      sortBy: String
      sortOrder: String
      page: Int
      limit: Int
      genre: String
      startYear: Int
      endYear: Int
    ): MovieResponse!

    movie(id: Int!): Movie

    # Add these queries
    actors: [Actor!]!
    actor(id: Int!): Actor

    reviews(movieId: Int!): [Review!]!
  }

  input MovieCreateInput {
    title: String!
    releaseYear: DateTime!
    duration: Int
    posterUrl: String
    plot: String
    imdbRating: String
    countryId: Int
  }

  input MovieWhereUniqueInput {
    id: Int!
  }

  input ReviewCreateInput {
    rating: Int!
    review: String
    username: String!
    movieId: Int!
  }

  type Mutation {
    addMovie(data: MovieCreateInput!): Movie!
    addReview(data: ReviewCreateInput!): Review!
  }
`;
