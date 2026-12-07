import { createClient } from "redis";

const redisClient = createClient({
  url: process.env.REDIS_URL||redis://default:v76BbI88W9KIye2lanDNS8xaWhO2lfhh@redis-18261.crce179.ap-south-1-1.ec2.cloud.redislabs.com:18261,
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
