// backend/models/Resource.js
import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    type: {
      type: String,
      enum: ["website", "scheme", "job", "scholarship", "other"],
      required: true
    },
    url: { type: String }, // official website link
    description: { type: String },
    isActive: { type: Boolean, default: true },

    // auto-update config
    sourceType: {
      type: String,
      enum: ["manual", "rss", "api", "html-scrape"],
      default: "manual"
    },
    sourceUrl: { type: String }, // RSS / API / HTML page URL

    // notifications के लिए internal counter
    latestUpdateId: { type: Number, default: 0 },

    lastUpdatedFromPortal: { type: Date }
  },
  { timestamps: true }
);

const Resource = mongoose.model("Resource", resourceSchema);
export default Resource;
