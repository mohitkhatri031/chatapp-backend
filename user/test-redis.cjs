
require("dotenv").config();

const { createClient } = require("redis");

const client = createClient({
    url: process.env.REDIS_URL,
    socket: {
        connectTimeout: 10000
    }
});

client.on("error", (err) => {
    console.log("Redis Client Error:", err.message);
});

async function testRedis() {
    try {
        console.log("Connecting to Upstash...");

        await client.connect();

        console.log("Redis connected successfully!");

        const response = await client.ping();

        console.log("PING response:", response);

        await client.set("mychat_test", "working");

        const value = await client.get("mychat_test");

        console.log("GET response:", value);

    } catch (error) {
        console.error("Redis Test Failed:", error);
    } finally {
        if (client.isOpen) {
            await client.quit();
        }
    }
}

testRedis();
