// backend/models/ResourceUpdate.js
import mongoose from "mongoose";

/**
 * हर बार जब किसी portal से नई जानकारी आती है,
 * तो उसका एक छोटा summary यहाँ store होगा.
 */

const resourceUpdateSchema = new mongoose.Schema(
  {
    resource: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resource",
      required: true
    },
    title: { type: String, required: true },   // e.g. "New SSC CGL Notification 2025"
    summary: { type: String },                 // short info
    link: { type: String },                    // direct link to notification
    publishedAt: { type: Date },              // portal पर publish time

    // इस resource के लिए sequential number (1,2,3...)
    updateNumber: { type: Number, required: true }
  },
  { timestamps: true }
);

const ResourceUpdate = mongoose.model("ResourceUpdate", resourceUpdateSchema);
export default ResourceUpdate;
