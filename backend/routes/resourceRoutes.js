// backend/routes/resourceRoutes.js

import express from "express";
import Resource from "../models/Resource.js";
import User from "../models/User.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

/**
 * GET /api/resources
 * Logged-in user के लिए सारे resources + hasNew flag
 */
router.get("/", protect, async (req, res) => {
  const { type, search } = req.query;
  const query = { isActive: true };

  if (type) query.type = type;
  if (search) {
    query.title = { $regex: search, $options: "i" };
  }

  const resources = await Resource.find(query).sort({
    updateCount: -1,
    lastUpdatedFromPortal: -1,
    updatedAt: -1
  });

  const user = await User.findById(req.user._id);
  const seen = user?.seenUpdates || new Map();

  const data = resources.map((r) => {
  const latest = r.latestUpdateId || 0;
  const seenLatest = seen.get(r._id.toString()) || 0;

  const newCountForUser = latest - seenLatest;  // इस user के लिए pending कितने
  const hasNew = newCountForUser > 0;

  return {
    ...r.toObject(),
    hasNew,
    newCountForUser
  };
});

  res.json(data);
});

/**
 * POST /api/resources/:id/mark-seen
 * current user ने इस portal की latest update देख ली
 */
router.post("/:id/mark-seen", protect, async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: "Not found" });

    const user = await User.findById(req.user._id);
    if (!user) return res.status(401).json({ message: "User not found" });

    const latest = resource.latestUpdateId || 0;

    user.seenUpdates.set(resource._id.toString(), latest);
    await user.save();

    res.json({ message: "Marked as seen", latest });
  } catch (err) {
    res.status(400).json({ message: "Could not mark seen" });
  }
});

/**
 * POST /api/resources
 * Admin – नया resource create
 */
router.post("/", protect, admin, async (req, res) => {
  try {
    const resource = await Resource.create(req.body);
    res.status(201).json(resource);
  } catch (err) {
    res.status(400).json({ message: "Invalid data" });
  }
});

/**
 * PUT /api/resources/:id
 * Admin – resource update
 */
router.put("/:id", protect, admin, async (req, res) => {
  try {
    const updated = await Resource.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Update failed" });
  }
});

/**
 * DELETE /api/resources/:id
 * Admin – resource delete
 */
router.delete("/:id", protect, admin, async (req, res) => {
  try {
    await Resource.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(400).json({ message: "Delete failed" });
  }
});

/**
 * PUT /api/resources/:id/mark-update
 * Admin – इस portal में नई info आई है
 */
router.put("/:id/mark-update", protect, admin, async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).json({ message: "Not found" });

    // अब केवल internal counter बढ़ा रहे हैं
    resource.latestUpdateId = (resource.latestUpdateId || 0) + 1;
    resource.lastUpdatedFromPortal = new Date();

    const saved = await resource.save();
    res.json(saved);
  } catch (err) {
    res.status(400).json({ message: "Update failed" });
  }
});

export default router;
