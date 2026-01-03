const express = require("express");
const { Pool } = require("pg");
const { createClient } = require("redis");

const host = "0.0.0.0";
const port = Number(process.env.PORT) || 3000;
const databaseUrl = process.env.DATABASE_URL || "";
const redisUrl = process.env.REDIS_URL || "";

const dbPool = databaseUrl ? new Pool({ connectionString: databaseUrl }) : null;
if (dbPool) {
  dbPool.on("error", (err) => {
    console.error("Postgres pool error:", err);
  });
}

const redisClient = redisUrl ? createClient({ url: redisUrl }) : null;
if (redisClient) {
  redisClient.on("error", (err) => {
    console.error("Redis client error:", err);
  });
}

const app = express();

app.use((req, res, next) => {
  const now = new Date().toISOString();
  const method = req.method || "GET";
  const url = req.originalUrl || req.url || "/";
  const remoteAddress =
    req.socket && req.socket.remoteAddress ? req.socket.remoteAddress : "unknown";

  console.log(`[${now}] ${method} ${url} from ${remoteAddress}`);
  next();
});

app.get("/health", (req, res) => {
  res.type("text").send("ok\n");
});

app.get("/", (req, res) => {
  res.type("text").send(`Hello from Node.js at-- ${new Date().toISOString()}\n`);
});

app.get("/db", async (req, res) => {
  if (!dbPool) {
    res.status(503).type("text").send("Database not configured\n");
    return;
  }

  try {
    const result = await dbPool.query("select now() as now");
    res.type("text").send(`db ok ${result.rows[0].now.toISOString()}\n`);
  } catch (err) {
    console.error("DB query failed:", err);
    res.status(500).type("text").send("db error\n");
  }
});

app.get("/cache", async (req, res) => {
  if (!redisClient || !redisClient.isReady) {
    res.status(503).type("text").send("Redis not configured\n");
    return;
  }

  try {
    const key = "sample:cache";
    const value = new Date().toISOString();
    await redisClient.set(key, value, { EX: 60 });
    const readBack = await redisClient.get(key);
    res.type("text").send(`cache ok ${readBack}\n`);
  } catch (err) {
    console.error("Redis command failed:", err);
    res.status(500).type("text").send("cache error\n");
  }
});

app.use((req, res) => {
  res.status(404).type("text").send("Not found\n");
});

const startServer = async () => {
  if (redisClient) {
    try {
      await redisClient.connect();
      console.log("Redis client connected");
    } catch (err) {
      console.error("Redis connect failed:", err);
    }
  }

  app.listen(port, host, () => {
    console.log(`Server listening on http://${host}:${port}`);
  });
};

startServer();
