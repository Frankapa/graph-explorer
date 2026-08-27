import express from "express";
import cors from "cors";
import "dotenv/config";
import { driver, verifyDatabaseConnection } from "./config/database.js";
import graphRoutes from "./routes/graph.routes.js";

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use("/api", graphRoutes);

app.get("/api/health", async (_req, res) => {
  try {
    await verifyDatabaseConnection();

    res.json({
      status: "ok",
      database: "connected"
    });
  } catch (error) {
    console.error("Database connection failed:", error);

    res.status(503).json({
      status: "error",
      database: "unavailable"
    });
  }
});

app.get("/", (_req, res) => {
  res.json({
    message: "Graph Explorer API"
  });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

process.on("SIGTERM", async () => {
  await driver.close();
  process.exit(0);
});