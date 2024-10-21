import express from 'express';
import { ApolloServer } from 'apollo-server-express';
import { typeDefs } from './graphql/schema';
import { resolvers } from './graphql/resolvers/index';
import { prisma } from './prisma/client';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());

// Apollo Server Setup
const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: () => ({ prisma }),
});

// Start Apollo Server
async function startServer() {
  await server.start();
  server.applyMiddleware({ app });

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(
      `GraphQL endpoint: http://localhost:${PORT}${server.graphqlPath}`
    );
  });
}

startServer();
