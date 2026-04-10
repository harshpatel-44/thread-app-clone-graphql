import { expressMiddleware } from "@as-integrations/express5";
import cors from "cors";
import express from "express";
import graphQlServerInit from "./graphql/index.js";
import { UserServices } from "./services/users.js";

const PORT = Number(process.env.PORT) || 8000;

const serverInit = async () => {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.use(
    "/graphql",
    expressMiddleware(await graphQlServerInit(), {
      context: async ({ req }) => {
        const token = req.headers["token"];
        try {
          const user = UserServices.decodeToken(token as string);
          return { user };
        } catch (e) {
          return {};
        }
      },
    }),
  );

  app.get("/", (req, res) => {
    return res.json({ message: "hello from the tsc server" });
  });

  app.listen(PORT, () => {
    return console.log("Server is runnong on the " + PORT);
  });
};

serverInit();
