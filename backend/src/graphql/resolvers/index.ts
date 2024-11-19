import { DateTimeResolver } from 'graphql-scalars';
import { movieResolvers } from './movieResolvers';
import { actorResolvers } from './actorResolvers';
import { movieActorResolvers } from './movieActorResolvers';
import { reviewResolvers } from './reviewResolvers';
import { userResolvers } from './userResolvers';
import { genreResolvers } from './genreResolvers';
import { watchlistResolvers } from './watchlistResolvers';
import { countryResolvers } from './countryResolvers';

export const resolvers = {
  DateTime: DateTimeResolver,
  Query: {
    ...movieResolvers.Query,
    ...actorResolvers.Query,
    ...reviewResolvers.Query,
    ...userResolvers.Query,
    ...watchlistResolvers.Query,
    ...genreResolvers.Query,
    ...countryResolvers.Query,
  },
  Mutation: {
    ...movieResolvers.Mutation,
    ...reviewResolvers.Mutation,
    ...userResolvers.Mutation,
    ...watchlistResolvers.Mutation,
  },

  Actor: {
    ...actorResolvers.Actor,
  },
  MovieActor: {
    ...movieActorResolvers.MovieActor,
  },
};
