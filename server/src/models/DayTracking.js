import mongoose from "mongoose";

const dayTrackingSchema = new mongoose.Schema({
  goalId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Goal", 
    required: true 
  },
  date: { type: String, required: true }, // Format: "YYYY-MM-DD"
  status: { 
    type: String, 
    enum: ["tick", "cross", "empty"], 
    default: "empty" 
  },
});

export default mongoose.model("DayTracking", dayTrackingSchema);