import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import sequelize from "./config/db.js";
import morgan from "morgan";
// import "./models/EmployeeModule.js";
// import "./models/productModel.js";
import { router as studentRoutes } from "./routes/studentRoutes.js";
import { router as EmployeeRoutes } from "./routes/EmployeeRoutes.js";
import redis from "redis";

import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express4";
import typeDefs from "./graphql/typeDefs.js";
import resolvers from "./graphql/resolvers.js";

// import redisClient from "./config/redis.js";

// const redis = require("redis");
const client = redis.createClient({
  url: "redis://127.0.0.1:6379",
});
client.connect();

// require('dotenv').config();

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(bodyParser.json({ extended: true }));
app.use(morgan("dev"));
app.use("/api/students", studentRoutes);
app.use("/api/employee", EmployeeRoutes);

app.get("/", (req, res) => {
  res.send("Student API is running.");
});
app.get("/gql", (req, res) => res.send("GraphQL Server Running 🚀"));

app.get("/cache-test", async (req, res) => {
  await redisClient.set("test-key", "Hello-Redis");
  const value = await redisClient.get("test-key");
  res.send(`Value from Redis: ${value}`);
});

async function startApolloServer() {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();

  app.use("/graphql", expressMiddleware(server));
}
startApolloServer();
sequelize
  .sync()
  .then(() => {
    console.log("All models were synchronized successfully.");
  })
  .catch((error) => {
    console.error("An error occurred while synchronizing the models:", error);
  });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is runinng on port ${PORT}`);
});
