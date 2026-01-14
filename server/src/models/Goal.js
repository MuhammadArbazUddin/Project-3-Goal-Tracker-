import mongoose from "mongoose";

const goalSchema = new mongoose.Schema({
  goalName: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Goal", goalSchema);