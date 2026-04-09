import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import express from "express";
import cors from "cors";
import { prisma } from "./lib/db.js";

const PORT = Number(process.env.PORT) || 8000;

const serverInit = async () => {
  const app = express();
  app.use(cors());
  app.use(express.json());

  const server = new ApolloServer({
    typeDefs: `
      type Query {
          hello: String
        }
      type Mutation {
        createUser(
          email: String!
          firstName: String!
          lastName: String!
          password: String!
        ): Boolean
      }
    `,
    resolvers: {
      Query: {
        hello: () => "Hello from graphql",
      },
      Mutation: {
        createUser: async (_, { firstName, lastName, email, password }) => {
          const payload = {
            firstName,
            lastName,
            email,
            password,
            salt: "TempSalt",
          };

          const upload = await prisma.user.create({ data: payload });
          console.log(upload);
          return true;
        },
      },
    },
  });

  await server.start();

  app.use("/graphql", expressMiddleware(server));

  app.get("/", (req, res) => {
    return res.json({ message: "hello from the tsc server" });
  });

  app.listen(PORT, () => {
    return console.log("Server is runnong on the " + PORT);
  });
};

serverInit();
