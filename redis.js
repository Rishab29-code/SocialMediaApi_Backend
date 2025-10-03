import Redis from "ioredis";

const redis = new Redis("redis://127.0.0.1:6379"); // force plain TCP

redis.on("connect", () => {
  console.log("✅ Connected to Redis");
});

redis.on("error", (err) => {
  console.error("❌ Redis error:", err);
});

export default redis;
