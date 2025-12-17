// backend/server.js

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import resourceRoutes from "./routes/resourceRoutes.js";
import updateRoutes from "./routes/updateRoutes.js";

import cron from "node-cron";
import { fetchUpdatesForAllResources } from "./services/updateFetcher.js";

dotenv.config();

const startServer = async () => {
  try {
    await connectDB(); // DB connect होने का wait

    const app = express();
    app.use(cors());
    app.use(express.json());

    // routes
    app.use("/api/auth", authRoutes);
    app.use("/api/resources", resourceRoutes);
    app.use("/api/updates", updateRoutes);

    // simple health check
    app.get("/", (req, res) => {
      res.send("Gov Portal API running");
    });

    // OPTIONAL: manual trigger for fetching updates (development/debug)
    app.get("/api/debug/fetch-updates", async (req, res) => {
      try {
        await fetchUpdatesForAllResources();
        res.json({ message: "Fetched updates" });
      } catch (err) {
        res.status(500).json({ message: err.message });
      }
    });

    // CRON: हर 30 मिनट में auto-source resources के लिए updates check करे
    cron.schedule("*/30 * * * *", () => {
      console.log("⏰ Cron: checking for updates...");
      fetchUpdatesForAllResources().catch((err) =>
        console.error("Cron fetch error:", err.message)
      );
    }); // node-cron में इसी तरह schedule किया जाता है।[web:111][web:108]

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`)
    );
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
};

startServer();
