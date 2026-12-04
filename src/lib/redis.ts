
import { createClient } from "redis";

const redisClient = createClient({
    username: process.env.REDIS_USERNAME,
    password: process.env.REDIS_PASSWORD,

   socket: {
    host: process.env.REDIS_HOST,
    port: Number(process.env.REDIS_PORT)
}
});

redisClient.on("error", (error) => {
    console.error("Redis connection error:", error);
});

export async function getRedisClient() {

    if (!redisClient.isOpen) {
        await redisClient.connect();
    }

    return redisClient;
}
