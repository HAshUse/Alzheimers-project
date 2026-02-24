import mongoose from "mongoose";

const scanSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    image: String,
    stage: String,
    confidence: String
  },
  { timestamps: true }
);

export default mongoose.model("Scan", scanSchema);