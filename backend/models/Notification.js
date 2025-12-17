// models/Notification.js
import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    resource: { type: mongoose.Schema.Types.ObjectId, ref: "Resource", required: true },
    title: { type: String, required: true },
    link: { type: String },
    publishedAt: { type: Date },
    hash: { type: String, index: true } // duplicate से बचने के लिए
  },
  { timestamps: true }
);

export default mongoose.model("Notification", notificationSchema);
