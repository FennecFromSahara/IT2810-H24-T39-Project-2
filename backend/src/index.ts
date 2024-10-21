import express, { Application } from 'express';
import { ApolloServer } from 'apollo-server-express';
import { typeDefs } from './schema';
import { resolvers } from './resolvers';

const app: Application = express();
const PORT = process.env.PORT || 3001; // port 3001 following the project description

// Middleware
app.use(express.json());

// Apollo Server Setup
const server = new ApolloServer({
  typeDefs,
  resolvers,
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
