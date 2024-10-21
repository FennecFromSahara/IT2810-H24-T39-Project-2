import { DateTimeResolver } from 'graphql-scalars';
import { movieResolvers } from './movieResolvers';
import { actorResolvers } from './actorResolvers';

export const resolvers = {
  DateTime: DateTimeResolver,
  Query: {
    ...movieResolvers.Query,
    ...actorResolvers.Query,
  },
  Mutation: {
    ...movieResolvers.Mutation,
  },
  Actor: {
    ...actorResolvers.Actor,
  },
};
