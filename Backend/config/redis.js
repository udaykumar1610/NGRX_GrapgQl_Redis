import { createClient } from "redis";
import dotenv from "dotenv";

dotenv.config();

const redisClient = createClient({
  socket: {
    host: process.env?.REDIS_HOST,
    port: process.env?.REDIS_PORT,
  },
  password: process.env?.REDIS_PASSWORD || undefined,
});

redisClient.on("connect", () => console.log("✅ Redis connected"));
redisClient.on("error", (error) =>
  console.error("❌ Redis error:", error.message)
);

await redisClient.connect();

export default redisClient;
