// backend/routes/updateRoutes.js

import express from "express";
import ResourceUpdate from "../models/ResourceUpdate.js";
import Resource from "../models/Resource.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * GET /api/updates/latest
 * पूरे portal के लिए सबसे नई 20 updates
 */
router.get("/latest", protect, async (req, res) => {
  try {
    // latest 20
    const updates = await ResourceUpdate.find({})
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(20)
      .populate("resource", "title type url"); // portal info भी साथ में

    const result = updates.map((u) => ({
      id: u._id,
      resourceId: u.resource?._id,
      resourceTitle: u.resource?.title,
      resourceType: u.resource?.type,
      portalUrl: u.resource?.url,
      title: u.title,
      summary: u.summary,
      link: u.link || u.portalUrl,
      publishedAt: u.publishedAt || u.createdAt
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ message: "Failed to load latest updates" });
  }
});

export default router;
