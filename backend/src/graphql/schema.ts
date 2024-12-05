import { gql } from 'apollo-server-express';

export const typeDefs = gql`
  scalar DateTime

  type Actor {
    id: Int!
    fullname: String!
    birthdate: DateTime
    description: String
    imageurl: String
    countryid: Int
    Country: Country
    movieActors: [MovieActor!]!
  }

  type User {
    id: Int!
    username: String!
    password: String!
    reviews: [Review!]!
  }

  type Country {
    id: Int!
    name: String!
    actors: [Actor!]!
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
    WatchlistEntry: [WatchlistEntry]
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
    userId: Int!
    user: User!
    reviewDate: DateTime!
    movie: Movie!
  }

  type WatchlistEntry {
    id: Int!
    movieId: Int!
    userId: Int!
    movie: Movie!
    user: User!
  }

  type MovieResponse {
    movies: [Movie!]!
    totalMovies: Int!
  }

  type ActorResponse {
    actors: [Actor!]!
    totalActors: Int!
  }

  type ReviewResponse {
    reviews: [Review!]!
    totalReviews: Int!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type UserStatistics {
    totalReviews: Int
    watchlistCount: Int
    averageRating: Float
  }

  type Query {
    # Movie queries
    movies(
      search: String
      sortBy: String
      sortOrder: String
      page: Int
      limit: Int
      genres: [String]
      startYear: Int
      endYear: Int
    ): MovieResponse!

    actors(
      search: String
      sortBy: String
      sortOrder: String
      page: Int
      limit: Int
      countryId: Int
      startYear: Int
      endYear: Int
    ): ActorResponse!

    movie(id: Int!): Movie

    # Actor queries

    actor(id: Int!): Actor

    # Review queries
    reviews(
      movieId: Int
      username: String
      page: Int
      limit: Int
    ): ReviewResponse!

    # User queries
    validateUser(username: String!, password: String): User

    # Genre queries
    genres: [Genre!]!
    # Country queries
    countries: [Country!]!

    # Watchlist movies
    getWatchlistMovies(limit: Int, page: Int, movieId: Int): MovieResponse!

    # User statistics
    userStatistics(username: String!): UserStatistics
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
    movieId: Int!
  }

  input UserInput {
    username: String!
    password: String
  }

  input UpdateWatchlistInput {
    movieId: Int!
  }

  type RemovedFromWatchlistResponse {
    count: Int!
  }

  type Mutation {
    addMovie(data: MovieCreateInput!): Movie!

    addReview(data: ReviewCreateInput!): Review!
    # Delete review
    deleteReview(id: Int!): Boolean

    createUser(data: UserInput!): User!

    addMovieToWatchlist(data: UpdateWatchlistInput!): WatchlistEntry!
    removeMovieFromWatchlist(
      data: UpdateWatchlistInput!
    ): RemovedFromWatchlistResponse!

    # Google Login Mutation
    googleLogin(token: String!): AuthPayload!
  }
`;
