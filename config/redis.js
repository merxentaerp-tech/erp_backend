import { createClient } from "redis";

const redisClient = createClient({
  url: process.env.REDIS_URL||redis-cli --tls -u redis://default:gQAAAAAAAsGtAAIgcDE4NDJiZTMzMzczMDY0MWU4YWViMWIxNDE5Y2E1MjQxNw@trusted-bunny-180653.upstash.io:6379,
});

redisClient.on("connect", () => {
  console.log("✅ Redis Connected");
});

redisClient.on("ready", () => {
  console.log("🚀 Redis Ready");
});

redisClient.on("error", (err) => {
  console.error("❌ Redis Error:", err);
});

await redisClient.connect();

export default redisClient;
