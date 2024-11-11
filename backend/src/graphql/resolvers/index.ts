import { DateTimeResolver } from 'graphql-scalars';
import { movieResolvers } from './movieResolvers';
import { actorResolvers } from './actorResolvers';
import { movieActorResolvers } from './movieActorResolvers';
import { reviewResolvers } from './reviewResolvers';
import { userResolvers } from './userResolvers';

export const resolvers = {
  DateTime: DateTimeResolver,
  Query: {
    ...movieResolvers.Query,
    ...actorResolvers.Query,
    ...reviewResolvers.Query,
    ...userResolvers.Query,
  },
  Mutation: {
    ...movieResolvers.Mutation,
    ...reviewResolvers.Mutation,
    ...userResolvers.Mutation,
  },
  Actor: {
    ...actorResolvers.Actor,
  },
  MovieActor: {
    ...movieActorResolvers.MovieActor,
  },
};
