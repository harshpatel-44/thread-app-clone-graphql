import { ApolloServer } from "@apollo/server";
import { User } from "./users/index.js";

const graphQlServerInit = async () => {
  const server = new ApolloServer({
    typeDefs: `#graphql
        ${User.typeDefs}
        type Query {
            ${User.queries}
            }
          type Mutation {
            ${User.mutation}
          }
        `,
    resolvers: {
      Query: {
        ...User.resolvers.queries,
      },
      Mutation: {
        ...User.resolvers.mutation,
      },
    },
  });

  await server.start();

  return server;
};

export default graphQlServerInit;
