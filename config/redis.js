
// import Redis from "ioredis";

// const redis = new Redis(process.env.REDIS_URL, {
//   maxRetriesPerRequest: null,
//   enableReadyCheck: true,
//   retryStrategy(times) {
//     return Math.min(times * 1000, 10000);
//   },
// });

// redis.on("connect", () => {
//   console.log("Redis connected successfully");
// });

// redis.on("error", (err) => {
//   console.error("Redis connection error:", err.message);
// });

// export default redis;
