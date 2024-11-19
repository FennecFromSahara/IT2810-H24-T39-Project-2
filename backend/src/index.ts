import express from 'express';
import process from 'node:process';
import { ApolloServer } from 'apollo-server-express';
import { typeDefs } from './graphql/schema';
import { resolvers } from './graphql/resolvers/index';
import { prisma } from './prisma/client';
import { validateAccessToken } from './authentication/jwtutils';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());

// Apollo Server Setup
const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: ({ req }) => {
    // Get token from headers and add the user data to context
    const token = req.headers.authorization || null;

    let username = null;
    if (token) {
      try {
        username = validateAccessToken(token.split(' ')[1]);
      } catch {
        username = null;
      }
    }
    return { prisma, username };
  },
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
